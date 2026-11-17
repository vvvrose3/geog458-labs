# Lab 7 Reflection
## The Journey Upstream
Victoria Rose | GEOG 458

1. The config.chapters array essentially houses all of the information pertaining to each chapter of the story. The forEach() loop works its way through the array, with chapter referring to the chapter it is currently working with and index referring to its numerical position within the array (starting at 0).

The chapter.id gives each HTML section its own unique identifier, which allows us to navigate to a particular chapter. The data-index attribute allows us to connect each HTML section back to its respective chapter in the configuration.

2. My understanding is that the activateChapter() function establishes what happens when a chapter becomes active, whereas observeChapters() determines which chapter should be active based on the reader's page position.

When a chapter is activated, its respective navigation link and chapter card are highlighted, and the camera moves to the location we assigned to it.

Since we know which chapter to start with, we can manually activate it without relying on the observer.

3. The central detection band is created by taking 45% of the height of the browser window and applying a negative margin of this amount to both the top and bottom of the viewport. This leaves about 10% of the window in the middle to serve as our detection area.

With the threshold set to 0, it matters when a section enters/leaves the detection area, rather than if 50% of the section is visible.

4. I thought it would be interesting to have a reader accompany a salmon on its journey upstream. With this in mind, I wanted the camera movements themselves to contribute to a more "on the ground" exploration of certain locations.

The center allows us to establish the geographical location we want to focus on, while zoom determines the scale we view it from. We can manipulate the perspectives by adjusting pitch (tilt) and bearing (rotation) settings of the camera.

I started with a broader view of Chico Bay to familiarize the reader with the area before honing in on where the creek intersects with the highway. I thought it was important for the second and third chapters to share the same coordinates, as I wanted to emphasize how this area had been transformed. For the final chapter, I moved farther upstream and zoomed back out to give a better sense of the larger network that salmon have access to.

I also wanted the aesthetics of the map to echo the subject matter. The color palette is modeled after the chum salmon (olives and plum). Initially I had tried to turn the basemap into satellite imagery, but there was a 429 error status that I could not get around. So instead I opted for this outdoors basemap to allow for a better sense of the waterways, reducing the saturation a bit so the basemap colors did not overwhelm my existing palette.

I also thought it would be fun to throw in a little fish that swims alongside the chapters as the reader navigates the story. A little nod to the salmon's journey.