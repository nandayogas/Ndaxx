FRAME/RAW WEBSITE — BRAND-INTEGRATED BUILD
==========================================

Open index.html in a browser. Keep the assets/ folder beside index.html.
No build step required. Google Fonts load online; system fallbacks are included.

FOLDER STRUCTURE
----------------
index.html
assets/
  art/     Site artwork: hero-sculpture.svg, project-vfx.svg, project-color.svg, project-film.svg
  brand/   Brand assets from FRAME_RAW_Brand_Assets_Pack:
           navigation_logo.png        Primary horizontal logo (navbar)
           footer_logo.png            Footer logo
           favicon.svg / .ico / -32   Compact FR monogram (favicon)
           apple-touch-icon.png       iOS home screen icon
           open_graph_1200x630.png    Social share image (og:image)
           logo_reveal.gif            Logo reveal animation (preloader)
           logo_reveal_end.png        Final frame, shown when the preloader ends
           loading_bar.svg            Preloader loading bar
           blueprint_decorative_element.png  Blueprint arcs behind the hero sculpture
           electric_slash.gif         Animated slash accent on the hero
           technical_corner_brackets.svg     Corner brackets (hero + project cards)
           blue_separator.svg         Section dividers
           scroll_indicator.svg       Scroll hint in the hero

PERFORMANCE NOTES
-----------------
- Images below the fold use loading="lazy" and decoding="async".
- Large decorative effects are disabled on phones (drop-shadow filter, spinning blueprint).
- All animations respect prefers-reduced-motion.
- Total asset size is roughly 300 KB.

DEPLOYMENT
----------
Upload index.html and the complete assets/ folder to your hosting root.
The contact email is a placeholder (hello@frameraw.studio); replace it with your real address.
Project titles, descriptions and years are placeholders and should be replaced with real work.
