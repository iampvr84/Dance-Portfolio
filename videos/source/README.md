# Blocky 3D video source

Three.js scene rendered frame-by-frame with Playwright, encoded with ffmpeg.

1. `npm i three` next to `index.html`, then serve the folder: `python3 -m http.server 8765`
2. `python3 build.py` assembles `index.html` from `index_v1.html` + `blockC.js` (the story/timeline)
3. `node render.js run <worker> <numWorkers>` once per worker (e.g. 0..3) writes `frames/`
4. `python3 music.py` writes `music.wav`
5. `ffmpeg -framerate 24 -i frames/f%05d.jpg -i music.wav -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest out.mp4`
