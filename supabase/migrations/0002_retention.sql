-- Deletes old enquiries every night at 02:00 UTC, using Supabase's scheduler.
create extension if not exists pg_cron;
select cron.schedule('delete-old-enquiries', '0 2 * * *', 'select public.delete_old_enquiries()');
