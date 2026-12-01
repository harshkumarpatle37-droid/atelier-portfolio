# Atelier portfolio

Next.js 15, React 19, Framer Motion and React Three Fiber.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Make it yours

- `data/site.ts`: name, tagline, intro, **email (empty for now, add yours)**, what-I-do list and the Instagram link with its preview card.
- `data/projects.ts`: the six reels, with category, length, client, role and the "In the edit" highlights. Add `tools` or `outcome` to a project to show those sections.
- `public/assets/`: the compressed reels, hover loops and poster frames. See `public/assets/README.md` for naming and the ffmpeg commands.
- `app/api/contact/route.ts`: the form validates and logs on the server. Connect Resend, Postmark or a webhook where the comment says so, otherwise messages are not delivered.

## The camera model

`public/models/camera.glb` is the hero object (`components/CameraModel.tsx`). To use a different model, replace that file, or change the `URL` constant in `CameraModel.tsx`. The code centres and sizes the model automatically, using a mesh named `Camera_01` if it exists.

The hero also has motion graphics: a viewfinder with a running timecode and an autofocus reticle that follows the cursor (`ViewfinderHUD.tsx`), and a looping film strip of the projects (`FilmStrip.tsx`).

## How the 3D works

- `components/Scene.tsx`: one fixed canvas with a full-screen fluid shader (domain-warped noise that bends toward the pointer and drifts with scroll) and three floating objects that react to pointer and scroll.
- `components/ContactOrb.tsx`: a small canvas beside the form that spins faster while you type and flashes when a message is sent.
- Reduced-motion settings freeze the shader and floating motion. Pixel ratio is capped at 1.5 for performance.
