/* Turns a hero master into looping web files:
   node scripts/build-hero-media.mjs media-source/hero-test-720p.mp4 [desktopHeight] */
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import ffmpeg from "ffmpeg-static";

const [input, height = "720"] = process.argv.slice(2);
if (!input) throw new Error("Pass the path of the master video.");
mkdirSync("public/media", { recursive: true });

const length = 10; // seconds used from the master
const fade = 1; // the end dissolves into the opening for this long
const loop = `[0:v]trim=${fade}:${length},setpts=PTS-STARTPTS,fps=24[a];[0:v]trim=0:${fade},setpts=PTS-STARTPTS,fps=24[b];[a][b]xfade=transition=fade:duration=${fade}:offset=${length - fade * 2}`;
const run = (args) => execFileSync(ffmpeg, ["-v", "error", "-y", ...args], { stdio: "inherit" });

function encode(output, filter, crf, maxrate) {
  run(["-i", input, "-filter_complex", `${loop},${filter},format=yuv420p[v]`, "-map", "[v]", "-an",
    "-c:v", "libx264", "-preset", "slow", "-crf", crf, "-maxrate", maxrate, "-bufsize", maxrate,
    "-movflags", "+faststart", output]);
  console.log(output, `${(statSync(output).size / 1e6).toFixed(2)} MB`);
}

encode("public/media/hero-wide.mp4", `scale=-2:${height}`, "25", "2600k");
encode("public/media/hero-tall.mp4", "crop=ih*0.62:ih,scale=-2:720", "27", "1050k");
// The poster is the first frame of the loop, so playback starts without a jump.
run(["-ss", String(fade), "-i", input, "-frames:v", "1", "-q:v", "3", "public/media/hero-poster.jpg"]);
