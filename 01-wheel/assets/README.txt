WHEEL IMAGES — drop your artwork in this folder, then point to it in index.html.

Open index.html and find the block marked:
   //  IMAGES — CHANGE YOUR ARTWORK HERE

1) BACKGROUND_IMAGE   page background behind the wheel.
   - Put e.g. background.jpg here, set:  var BACKGROUND_IMAGE = "assets/background.jpg";
   - Recommended ~1200x2000px (portrait, tablet). A dark overlay is auto-added for legibility.

2) CENTER_LOGO        small round logo in the middle hub of the wheel.
   - Put e.g. logo.png here, set:  var CENTER_LOGO = "assets/logo.png";
   - Square image works best (shown at 64x64, circular crop). Leave "" to show the word SPIN.

3) WEDGE_IMAGES       a picture inside each wheel segment.
   - One entry per wedge, IN THE SAME ORDER as your prizes (wedge 0 = first prize).
   - Example:
       var WEDGE_IMAGES = [
         "assets/wings.png",
         "assets/tryagain.png",
         "assets/r20.png",
         ...
       ];
   - Use "" for any wedge that should stay a solid colour.
   - Images are clipped to the wedge shape; use ~400x400px squares for best results.
   - WEDGE_SHOW_LABEL = true  keeps the text label on top of the image.

NOTE: the number of wedges = the number of prizes for that store (from the Google Sheet
when live, or DEMO_PRIZES in demo mode). Match the order of WEDGE_IMAGES to those prizes.
