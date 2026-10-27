# Public homepage / light studio edition

Scope: the public `#/` landing page only. Its component imports its own scoped
stylesheet; all new selectors belong to `.canvas-home-editorial`. The original
scroll-driven 3D studio is preserved. No application, project, admin, login,
settings, plan page or backend source was changed for this redesign.

The light homepage adds a readable studio statement, assembling service cards,
an authored work specimen, clear pricing, a process sequence, a trial ticket and
an invitation. The prices and six/twelve-page limits come from the existing
shared human plans. The ticket avoids promising a fixed number of AI requests
for a fixed credit spend. The statement's unlit words stay visible in muted ink
while scrolling changes their emphasis.

The additional choreography shares one demand frame and cached geometry, sleeps
at rest, scopes its observers/listeners to the component, and supports reduced
motion and fine-pointer input. Existing hero rendering and camera behavior are
retained. First-screen text is visible before enhancement.

Verification: production build; desktop and approximately 390px phone visual
review with the 3D scene present and no horizontal document overflow. The
homepage's pricing action reached its cards. Opening `#/plans` removed the home
wrapper, retained the existing plan screen, and displayed the unchanged prices
and six/twelve-page limits. No automated tests were added or run. This is not a
full device/performance audit of all application routes.

The separately prepared Veloce demo compatibility repair normalizes old stored
exterior labels against the current configurator choices. It does not clear the
saved garage and is independent of the public Canvas redesign.
