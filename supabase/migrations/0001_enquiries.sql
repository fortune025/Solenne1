-- Enquiries from the quote and contact forms.
-- Only the server's secret key (service_role) can reach anything here.

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  submission_key text not null unique,
  reference_code text not null unique,
  source text not null check (source in ('quote', 'contact')),
  category text not null check (category in
    ('residential', 'commercial', 'inverter-battery', 'maintenance', 'consultation', 'other')),
  customer_type text check (customer_type in ('home', 'business')),
  status text not null default 'new' check (status in
    ('new', 'contacted', 'consultation_scheduled', 'assessment_in_progress',
     'proposal_sent', 'converted', 'lost')),
  full_name text not null,
  company_name text,
  email text,
  phone text,
  preferred_contact_method text not null
    check (preferred_contact_method in ('email', 'phone', 'whatsapp')),
  state text,
  city text,
  timeline text,
  message text,
  project_details jsonb not null default '{}',
  consent_at timestamptz not null default now(),
  -- 'skipped' means there was no address to send to, or email isn't set up.
  admin_email_status text not null default 'pending'
    check (admin_email_status in ('pending', 'sent', 'failed', 'skipped')),
  customer_email_status text not null default 'pending'
    check (customer_email_status in ('pending', 'sent', 'failed', 'skipped')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (email is not null or phone is not null)
);

create index enquiries_status_created on public.enquiries (status, created_at desc);
create index enquiries_created on public.enquiries (created_at);

create table public.enquiry_activity (
  id bigint generated always as identity primary key,
  enquiry_id uuid not null references public.enquiries (id) on delete cascade,
  type text not null,
  detail jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index enquiry_activity_enquiry on public.enquiry_activity (enquiry_id, created_at);

-- Holds a scrambled IP address for up to a day, never the address itself.
create table public.enquiry_rate_limits (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index enquiry_rate_limits_recent on public.enquiry_rate_limits (ip_hash, created_at);

-- No policies are created, so the public keys can't read or write any row.
alter table public.enquiries enable row level security;
alter table public.enquiry_activity enable row level security;
alter table public.enquiry_rate_limits enable row level security;

revoke all on public.enquiries, public.enquiry_activity, public.enquiry_rate_limits
  from public, anon, authenticated;
grant select, insert, update, delete
  on public.enquiries, public.enquiry_activity, public.enquiry_rate_limits to service_role;

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger enquiries_touch before update on public.enquiries
  for each row execute function public.touch_updated_at();

-- Saves an enquiry with its first activity entry. Returns one of:
--   saved         a new row was added
--   duplicate     this submission was already saved, so its reference is returned
--   rate_limited  too many enquiries from one connection in the last hour
create function public.submit_enquiry(
  enquiry jsonb, submission_key text, reference_code text, ip_hash text
) returns jsonb
language plpgsql security invoker set search_path = '' as $$
#variable_conflict use_column
declare
  existing text;
  new_id uuid;
begin
  -- Identical submissions, and then requests from one connection, wait their turn.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(submit_enquiry.submission_key, 0));
  select e.reference_code into existing
    from public.enquiries e where e.submission_key = submit_enquiry.submission_key;
  if existing is not null then
    return jsonb_build_object('status', 'duplicate', 'reference', existing);
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(submit_enquiry.ip_hash, 1));
  delete from public.enquiry_rate_limits r where r.created_at < now() - interval '1 day';
  if (select count(*) from public.enquiry_rate_limits r
      where r.ip_hash = submit_enquiry.ip_hash
        and r.created_at > now() - interval '1 hour') >= 5 then
    return jsonb_build_object('status', 'rate_limited');
  end if;
  insert into public.enquiry_rate_limits (ip_hash) values (submit_enquiry.ip_hash);

  insert into public.enquiries (
    submission_key, reference_code, source, category, customer_type, full_name, company_name,
    email, phone, preferred_contact_method, state, city, timeline, message, project_details
  ) values (
    submit_enquiry.submission_key, submit_enquiry.reference_code,
    enquiry->>'source', enquiry->>'category', enquiry->>'customer_type',
    enquiry->>'full_name', enquiry->>'company_name', enquiry->>'email', enquiry->>'phone',
    enquiry->>'preferred_contact_method', enquiry->>'state', enquiry->>'city',
    enquiry->>'timeline', enquiry->>'message', coalesce(enquiry->'project_details', '{}')
  ) returning id into new_id;

  insert into public.enquiry_activity (enquiry_id, type) values (new_id, 'received');
  return jsonb_build_object('status', 'saved', 'reference', submit_enquiry.reference_code);
end;
$$;

create function public.record_enquiry_emails(reference_code text, admin_status text, customer_status text)
returns void
language plpgsql security invoker set search_path = '' as $$
#variable_conflict use_column
declare
  found_id uuid;
begin
  update public.enquiries e
    set admin_email_status = admin_status, customer_email_status = customer_status
    where e.reference_code = record_enquiry_emails.reference_code
    returning e.id into found_id;
  if found_id is not null and 'failed' in (admin_status, customer_status) then
    insert into public.enquiry_activity (enquiry_id, type, detail)
      values (found_id, 'email_failed',
        jsonb_build_object('admin', admin_status, 'customer', customer_status));
  end if;
end;
$$;

-- The privacy policy says demo enquiries are deleted within 90 days.
create function public.delete_old_enquiries() returns void
language sql security invoker set search_path = '' as $$
  delete from public.enquiries where created_at < now() - interval '89 days';
  delete from public.enquiry_rate_limits where created_at < now() - interval '1 day';
$$;

revoke execute on function public.touch_updated_at() from public, anon, authenticated;
revoke execute on function public.submit_enquiry(jsonb, text, text, text) from public, anon, authenticated;
revoke execute on function public.record_enquiry_emails(text, text, text) from public, anon, authenticated;
revoke execute on function public.delete_old_enquiries() from public, anon, authenticated;
grant execute on function public.submit_enquiry(jsonb, text, text, text) to service_role;
grant execute on function public.record_enquiry_emails(text, text, text) to service_role;
grant execute on function public.delete_old_enquiries() to service_role;
