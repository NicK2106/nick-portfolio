NICK PORTFOLIO — PROJECT IMAGE & VIDEO GUIDE

KEEPING THE ORIGINAL GRID
The Work section stays as a simple responsive two-column grid (one column on smaller screens). Keep each project inside an <article class="project"> card. The preview frames keep a consistent visual size and crop the preview neatly; the click-to-open preview shows the full image.

ADDING AN IMAGE PROJECT
1. Copy your image into this folder: assets/projects/
2. Use a clear filename, such as blender-005.png or frontend-006.webp.
3. Duplicate an existing <article class="project"> block in index.html.
4. Update the image path, title, category, project number, and description.
5. Use data-category="3d" for Blender work or data-category="web" for frontend / system work.
6. On the artwork link, set href to the image path and add data-kind="image" plus data-title, data-category-label, and data-description.

PROJECT FILTERS & PREVIEW
The Work section has All Work, 3D / Blender, and Web / Systems filters. Clicking an artwork opens a larger preview. The image preview uses the original image file, so a cropped thumbnail does not limit what can be viewed in the popup.

ADDING A BLENDER RENDER VIDEO
1. Export your animation as an MP4 (H.264 is a good web-friendly format).
2. Copy it into assets/projects/, for example blender-render-005.mp4.
3. In a duplicated project card, replace the artwork link and image with:

<a class="project-art" href="assets/projects/blender-render-005.mp4"
   data-kind="video" data-title="My Blender Animation"
   data-category-label="3D / ANIMATION"
   data-description="A short description of the scene and render.">
  <span class="art-label">BLENDER / 005</span>
  <video muted playsinline preload="metadata">
    <source src="assets/projects/blender-render-005.mp4" type="video/mp4">
  </video>
  <span class="art-arrow">↗</span>
</a>

4. Set the parent article to data-category="3d".
5. Keep videos optimized and reasonably short for faster loading. The project opens a larger player with controls when clicked.

CURRENT PROJECT IMAGES
- Starset.png
- Untitled.png
- Drag.png
- sample.png

TIP
Keep the original high-resolution render, but use optimized copies for website loading. Replace hello@example.com in index.html with your preferred public contact email before publishing.


IMAGE GRID NOTE (V1)
The Work section now uses the V2-style masonry image grid. Add each new project as an article inside #projectGrid. Images keep their natural aspect ratio and fill the available column width without being stretched or forced into a fixed-height crop. The grid uses two columns on desktop and one column on smaller screens. Browser zoom can change how much fits across the viewport, but the layout remains responsive and image proportions stay intact.
