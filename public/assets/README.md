# assets

Media for the site. The API route `/api/showreels` reads this folder, so new files need no code changes
(only a new *project* needs an entry in `data/projects.ts`).

```
assets/
  reel-01.mp4              hero backdrop (muted, blurred) and the About-section reel
  <slug>.mp4               short silent loop, plays when a work card is hovered
  full/reel-01.mp4         intro reel with sound (About section)
  full/<slug>.mp4          full reel with sound (case-study player)
  posters/reel-01.jpg      still frame for the hero / About reel
  posters/<slug>.jpg       still frame for cards, the film strip and as the video poster
```

Slugs: `one-percent-back`, `open-to-below`, `market-is-shifting`, `b-one`, `final-edit-v3`, `never-win-a-slam`.

**Hero reels.** Any video in the top level of this folder whose name is not a project slug plays in the hero.
Several files play one after another in alphabetical order (`reel-01.mp4`, `reel-02.mp4`).
The reels are vertical (9:16), so the hero shows them as a blurred colour wash, and the sharp version plays in a phone frame in the About section.

**Encoding.** Files here were re-encoded from the original phone videos: H.264, 720 px wide, CRF 27 to 28, `faststart`.
Hover loops are 8 s, 480 px wide, no audio. To add a project, run:

```bash
ffmpeg -i source.mp4 -vf "scale=720:-2,fps=30" -c:v libx264 -crf 28 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart full/<slug>.mp4
ffmpeg -i source.mp4 -t 8 -an -vf "scale=480:-2,fps=24" -c:v libx264 -crf 30 -pix_fmt yuv420p -movflags +faststart <slug>.mp4
ffmpeg -ss 1.5 -i source.mp4 -frames:v 1 -vf "scale=540:-2" -q:v 4 posters/<slug>.jpg
```
