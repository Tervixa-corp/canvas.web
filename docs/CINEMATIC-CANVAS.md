# Canvas visual design

Canvas uses a bright porcelain, green and mint palette, with glass navigation, layered surfaces and a scroll-controlled public introduction.

## Introduction

- The native document scroll advances four chapters: Imagine, Design, Connect and Launch.
- A sticky viewport holds the scene. Scrolling backwards reverses the scene. Wheel and touch input are not intercepted.
- Chapter buttons navigate to the corresponding point in the sequence. Explore plans skips directly to pricing.
- The 3D scene contains extruded website screens, a mobile device, feature panels, lit spheres and orbit rings. Website artwork is drawn locally; it uses no video hosting, third-party 3D asset service or cloud storage.
- Three.js is imported dynamically only on the public homepage when animation is enabled. Private workspaces do not load the renderer.
- Pixel density is capped, animation is limited to 40 frames per second, and rendering stops outside the scene or in a hidden tab. Geometry, textures, renderer and observers are disposed when the route changes.
- The initial CSS 3D poster remains available if WebGL fails or data saving is enabled. The text and actions work independently of the renderer.
- System reduced motion and very short viewports replace the long sequence with a normal layout and readable chapter summaries. The owner requested removal of manual play/pause controls; animations follow the system preference instead of the former stored pause setting.

## Navigation and other pages

- The public header is fixed above its sibling page content. The new scene starts behind it, giving the transparent glass an actual backdrop to blur.
- Desktop glass uses 44px blur; phone glass uses 32px. Tint and white edge highlights remain subtle. Browsers without backdrop filtering receive an opaque fallback.
- The standard `backdrop-filter` declaration follows the WebKit version. The CSS optimizer otherwise retained only the prefix, leaving the production bar unblurred in a browser that supports only the standard property.
- Pricing, process, portfolio and authentication screens share the bright public visual language. Authentication forms retain high-contrast surfaces.
- Admin and customer workspaces use light glass navigation and bright work surfaces. Forms, conversations, previews, customer permissions and backend behavior remain intact.
- Scope, prices, care periods, first-project eligibility and pilot availability continue to follow the existing catalogue and policies.

## Source

- `src/cinematic-home.jsx`: scroll progress, accessible chapters and public sections.
- `src/studio-scene.js`: procedural 3D scene and resource lifecycle.
- `src/canvas-modern.css`: shared theme, cinematic layout and responsive variants.
- `src/canvas-motion.jsx`: shared motion preference, decorative parallax and pointer feedback. Content reveal animations are removed.

This change does not enable a paid cloud service. Three.js is an open-source frontend dependency.
