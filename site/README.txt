FRAME/RAW WEBSITE — DEMO PROJECTS BUILD
=======================================

Open index.html in a browser. Keep the assets/ folder beside index.html.
No build step required. Google Fonts and the model-viewer script load online.

PROJECT CARDS (5 categories)
----------------------------
3D ART          NIGHT FORECOURT   thumb: assets/demo/thumbs/3d-art.webp   video: assets/demo/video/3d-art.mp4
VFX             PLASMA STUDY      thumb: assets/demo/thumbs/vfx.webp      video: assets/demo/video/vfx.mp4
MOTION DESIGN   KINETIC TYPE      thumb: assets/demo/thumbs/motion-design.webp
CINEMATIC FILM  LETTERBOX STUDY   thumb: assets/demo/thumbs/cinematic-film.webp
COLOR GRADING   TEAL & ICE GRADE  thumb: assets/demo/thumbs/color-grading.webp

All five are DEMO PROJECT / CONCEPT ART and are labelled as such on the card, in the
lightbox, and inside the thumbnail and video frames.

HOW TO REPLACE A PLACEHOLDER WITH REAL WORK
-------------------------------------------
1. Export a thumbnail at 960x600 (WebP or JPG) and a short loop at 720x450 (MP4, H.264).
2. Put them in assets/demo/thumbs/ and assets/demo/video/ with the same file names,
   or update the paths in index.html.
3. Change the card text: data-title, data-meta, the <strong> and <small> labels.
4. Remove the "DEMO PROJECT" badge (class="demo-badge") and the CONCEPT ART notes
   once the work is final.
5. For a card without video, remove data-video. The lightbox will show the image instead.

3D ART
------
The INTERACTIVE 3D button loads assets/models/subaru-night-scene.glb in <model-viewer>.
If the model appears on its side, change orientation="-90deg 0deg 0deg" in the script.
Interactive 3D needs an internet connection for the model-viewer script.

PERFORMANCE NOTES
-----------------
- Card videos are not downloaded until a desktop user hovers. Phones open them in the lightbox.
- Images below the fold use loading="lazy" and decoding="async".
- Heavy effects (drop-shadow filter, spinning blueprint) are disabled on phones.
- All animations respect prefers-reduced-motion.

DEPLOYMENT
----------
Upload index.html and the complete assets/ folder to your hosting root.
The contact email is a placeholder (hello@frameraw.studio). Replace it with your real address.
