# Lattice

Lattice is a custom-built procedural generation and algorithm visualization playground. These include mazes, procedural generation, Mandelbrot traversal, and much more. Dive in and explore!

**Deployed at:** [ash-iol.github.io/lattice/](https://ash-iol.github.io/lattice/)

## Desc

Hi! This project stems from my interest to learn to use a modern rendering tool like HTML Canvas. I've been making a bunch of random stuff--whatever my interests lead me to--and throwing them into this project. Check it out!

NOTE: **SOME OF THE ALGORITHMS LIKE PERLIN NOISE ARE COMPUTATIONALLY HEAVY SO IT'S NORMAL IF IT TAKES A COUPLE SECONDS TO INTIALIZE**

## Report Bugs

Bug Report Forms: [forms.gle/XKHftqe2zWnnmZyv7](https://forms.gle/XKHftqe2zWnnmZyv7)

Reporting bugs really helps me improve my project and is greatly appreciated.

## Tech Stack

- HTML
- CSS
- TypeScript

## Versions
### W1: "HTML Canvas Whiteboard"

**Demo Link:** [ash-iol.github.io/lattice/versions/w1](https://ash-iol.github.io/lattice/versions/w1)

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings!

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)

**Examples:**

<img width="1440" height="671" alt="image" src="https://github.com/user-attachments/assets/ac4373b6-a2a3-4e50-9b2f-ee46b5c86411" />

### W2: "HTML Canvas Generative Art Experiment"

**Demo Link:** [ash-iol.github.io/lattice/versions/w2](https://ash-iol.github.io/lattice/versions/w2)

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings!

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)

**New changes from previous week:**

- "Sticky Particle Collision" Background
- Better flashlight
- Cleaner UI
- Constellation Effects
- Better color customization

**Examples:**

<img width="1470" height="956" alt="image" src="https://github.com/user-attachments/assets/adbacdaa-25ef-4392-a9dd-9fb1a395742e" />

### W3: "Perlin Noise"

**Demo Link:** [ash-iol.github.io/lattice/versions/w3](https://ash-iol.github.io/lattice/versions/w3)

**Update overview:**

This update focuses on random generation and implements a from-scratch perlin noise algorithm.

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings!

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)

**New changes from previous week:**

- BFS Island (A BFS floodfill algorithm with randomness)
- Caves (Another BFS that carves caves)
- Perlin Noise (A image of randomly generated perlin noise of octave 4)
- Map (A randomly generated map created using perlin noise).

**Examples:**

<img width="1470" height="956" alt="image" src="https://github.com/user-attachments/assets/616c478d-3e17-4cd4-a7ae-bf88515b2d32" />

### W4: "Algorithmic Generation Playground"

**Demo Link:** [ash-iol.github.io/lattice/versions/w4](https://ash-iol.github.io/lattice/versions/w4)

**Update overview:**

This update adds 3 new algorithms: the Mandelbrot set, Bridson's algorithm, and one I invented: Bridcident Algorithm

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings! To test what this specific update adds: try the Mandelbrot Fractal, Brison's Algorthm, and Bridcident Algorthm backgrounds.

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)
- Mandelbrot set allows pannigng and zooming with wasdqe

**New changes from previous week:**

- Mandelbrot Fractal
- Bridson's Algorithm
- Bridcident Algorithm

**Examples:**

<img width="1466" height="920" alt="image" src="https://github.com/user-attachments/assets/fb7370ef-1834-4c7e-8bdc-148b0fbef2db" />

### W5: "Algorithmic Generation Playground 2"

**Demo Link:** [ash-iol.github.io/lattice/versions/w5](https://ash-iol.github.io/lattice/versions/w5)

**Update overview:**

This update cleans up some design, adds random perfect mazes with bfs and dfs search animations, and adds a conway's game of life randomly generated infinite simulation.

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings! To test what this specific update adds: try the new cleaned up control panel in the right, try the conways game of life background, and try the maze background and press b to run BFS and press d to run DFS.

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)
- Mandelbrot set allows pannigng and zooming with wasdqe
- Responsive and clean control panel
- Maze allows bfs and dfs animations with b and d.

**New changes from previous week:**

- Clean and responsive control panel with search feature
- Conway's Game of Life simulation (runs automatically and resets when it hits a dead end)
- DFS perfect maze generation
- DFS and BFS search algorthm animations for the maze

**Examples:**

<img width="1470" height="918" alt="image" src="https://github.com/user-attachments/assets/4fd35f3a-39b0-4169-88ec-810ee79da583" />

### W6: "Algorithmic Generation Playground 3"

**Demo Link:** [ash-iol.github.io/lattice/versions/w6](https://ash-iol.github.io/lattice/versions/w6)

**Update overview:**

This update revamps the cursor selection system and moves it to a bar that can be dragged around the screen rather than a "cursor modes" in the side panel. Additionally, it improves Conway's Game of Life by displaying a much more elaborate and larger scale grid. And it also introduces 1-0 BFS and A* algorithms to the maze background.

**How to test:**

Simply open the website and mess around with the settings panel to the right, and the cursor options panel in the top left corner. Try different configurations of cursor settings and background settings! To test what this specific update adds: try dragging around and messing with the cursor bar, try the new expanded conway's game of life background, and try the "Perfect Maze" background, here are the controls: a = A*, b = BFS, d = DFS, 1 = 1-0 VFS, and r = reset. Sorry I didn't get a chance to add a instructions or controls inside the app this week but next week I'll do my best to add it.

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)
- Mandelbrot set allows pannigng and zooming with wasdqe
- Responsive and clean control panel
- Maze allows A*, BFS, DFS, and 1-0 BFS with a, b, d, 1.

**New changes from previous week:**

- Conways Game of Life Grid now fills up the entire screen and can get much larger rather than being restricted to an 8by8 square, it still uses blazing fast bitmasks to simulate it
- Added my own implementation of a MaxHeap data structure
- Designed all the assets used in the cursor bar
- Added a A* algorithm and a 1-0 BFS algorithm as additions to the maze background
- Made sure the cursor options bar can be fluidly dragged around the screen while staying in bounds when expanding
- Added a modern and responsive cursor options bar
- Fixed minor bugs with the flashlight size restrictions

**Examples:**

<img width="1466" height="906" alt="image" src="https://github.com/user-attachments/assets/e9843268-5ea6-4c91-a3f7-9d6edf37bf43" />

### W7: "Lattice (WIP)"

**Demo Link:** [ash-iol.github.io/lattice/versions/w7](https://ash-iol.github.io/lattice/versions/w7)

**Update overview:**

This update introduces a lot of customizability. It allows the user to manually set the seed. There's also a lot of control's and metrics displayed for each of the specific backgrounds. Explore to find out.

**How to test:**

Simply open the website and mess around with the settings panel to the right, and the cursor options panel in the top left corner. Try different configurations of cursor settings and background settings! To test what this specific update adds: explore each of the backgrounds and their telemetry and bindings.

**What works:**

- You can select backgrounds
- You can select cursors
- You can do each of the controls associated with each of the backgrounds - but there isn't much customizability or metrics for cursors yet.

**New changes from previous week:**

- Added telemetry and bindings sections to the right panel
- Redraw and seed functionalities are available wherever useful
- Conways game of life:
  - Resize Rows
  - restart
  - Copy seed
  - control speed
  - pause
  - manually select cells
  - copy/paste grid
  - clear grid
  - toggle auto reset
- Dots/Constelltions/Particles/etc..
  - control size
  - restart
- Perlin Noise / Map
  - Control octaves
- Set/Copy seed

**Examples:**

<img width="1463" height="794" alt="image" src="https://github.com/user-attachments/assets/89a011e7-4672-4945-80aa-d1c76f9a5675" />

### W8: "Lattice (WIP 2)"

**Demo Link:** [ash-iol.github.io/lattice/versions/w8](https://ash-iol.github.io/lattice/versions/w8)

**Update overview:**

This update builds apon the previous update, adds a lot more customization to certain background like the maze and bridson's algorithm, and most importantly makes the pen tool usable, featuring interpolation and natural thickness when drawing. Additionally, it adds an essential notifications functionality to the app that looks smart and clean and makes it very easy to notify the users from any code file.

**How to test:**

Simply open the website and mess around with the settings panel to the right, and the cursor options panel in the top left corner. Click around, see what you can do! To test what this specific update adds: 

- try hovering over each of the cursor options to test out the notifications. 
- Select the paintbrush tool to draw. 
- And try messing around with the new bindings for bridson's algorithm and the maze.

**New changes from previous week:**

- Upon finishing the maze, the path from start to end is now displayed.
- Maze no longer has a strict square restriction and will be rectanglular as space allows it.
- Added a "draw weird maze" option to draw a weird maze that uses an accidental algorithm to create the maze.
- Added option to resize maze
- Added option to contorl the maze interval
- Added option to resize the bridson frequency
- Added option to control the size of the cursor stuff using the scroll bar
- Added a notifications system that smoothly dsplays notifications
- Worked on the drawing tool
  - Currently, you are able to draw stuff, which use interpolation and dynamic size adjustment to have natural smooth lines
  - However, you cannot erase, fill, color-pick, etc. (Which I will add during the next update).

P.S. I did experiment with like bell curves and stuff for the size adjustment but it seemed to not be the best option to I used a simple inverse proportional scale with the average velocity.

**Bug Fixes**:
- Maze wasn't using the proper randomization manager so i updated that to make it deterministic.
- Maze wasn't using the proper set seed
- The scrolling feature to control the flashlight size was just really messy so I cleaned that up.
- RNG was used in both the cursor and the background, which was bad because they can interleave and ruin the deterministic aspect. So I changed the cursor stuff to Math.random().
- Recursive DFS seemed to cause issues when the maze size is big so I changed it to recursive
  - While doing this, I accidentally messed up and made a funny algorithm but I left it in just for fun
- Fixed some stutters and hops and stuff with the notificaiton system
- There were a lot of debuggin logs that were flooding up teh console so removed those.

And I am aware that not all the cursors work beautifully and that changing the cursors causes annoying quirks but they will be fixed in a future update!

**Examples:**

<img width="1470" height="956" alt="image" src="https://github.com/user-attachments/assets/87a25206-aa50-4035-8636-a71a071d5508" />

### W9: "Lattice (WIP 3)"

**Demo Link:** [ash-iol.github.io/lattice/versions/w9](https://ash-iol.github.io/lattice/versions/w9)

**Update overview:**

This update builds apon the previous update, adding a new algorithm to the maze and adding a bunch of new drawing features like fill, erase, color-pick, and mirror. 

**How to test:**

Simply open the website and mess around with the settings panel to the right, and the cursor options panel in the top left corner. Click around, see what you can do! To test what this specific update adds: 

- Try random backgrounds and try clicking different controls to see the notifications at the bottom left
- Try pressing g with teh maze background to test the GBFS
- Try messing around with thedrawing tool in the top right, click it open then select the painbrush tool (itll then open another options set that lets you pick between tools)
- Try the mirror feaure, the up and down arrow buttons increase / decrease the mirror cnt.

**New changes from previous week:**

- Eraser toggle
- Mirror toggle
- Inc/dec mirror cnt
- Strokes also appear when cursor don't move
- Drawing tool selection interface, styled and made sure its responsive and clean w/ animations
- New icons for drawing tool options
- Made maze reset properly
- Added notifcatinos for coying and adjusting settings for abckgrounds and cursor
- Added a GBFS (greedy bfs) mode to the maze
- Imporved mouseholdd etection
- Seperated backgorund and cursor metrics so its organized

**Bug Fixes**:
- Fixed a bug where the deployment wasn't able to find the files.
- Fixed a bug where A* wasn't working properly
- Fixed a bug where metrics wren't cleared properly
- Fixed a bug where it doesn't count mouse-ups properly
- Fixed a bug in my Heap class where it used the wrong leaf index for sift-down
- Fixed floating-point interpolation errors in drawing tool
- Fixed the pressure feature int he brush tool being ivnersed
- Fixed a bug wth erasing not erasing

**And currently in this version you will also see a toggle option that has a circle for its icon, it is planned to be complete idn the future and doesn't current work. It's to toggle the pressure for the drawing tool.**

**Examples:**

<img width="1470" height="920" alt="image" src="https://github.com/user-attachments/assets/635a4b8f-d89c-40cc-a22a-a2e467139cea" />

### W10: "Lattice (WIP 4)"

**Demo Link:** [ash-iol.github.io/lattice/versions/w10](https://ash-iol.github.io/lattice/versions/w10)

**Update overview:**

This update builds upon the previous updates, including bug fixes, and a circular maze background.

**How to test:**

Simply open the website and mess around with the settings panel to the right, and the cursor options panel in the top left corner. Click around, see what you can do! To test what this specific update adds: 

- Go to the circular maze background
 - Mess around with different maze sizes (w and s)
 - Try different algorithms (controls are in the right panel)

**New changes from previous week:**

- Added circular maze
- Uses fast array-based binary tree + bitmasks to run operations
- Struggles:
  - Pointer traversal with tree indices was difficult and caused a lot of bugs
  - Drawing the maze took a lot of iterations, finding the exact positions and drawing arcs and lines.

Something to note: the maximum size for the circular maze is very low, i plan to make it higher by using a sparse map instead of an array.

**Bug Fixes**:

- Cursor bar no longer clips outside the screen when the drawing-tool-options opens
- Reset for cursor and background overlap with each other and that is fixed by changing the binding.
- Grabbing cursor bar no longer triggers cursor events elsewhere
- Maximum size for regular maze was very very big and causes page to become nonresponsive

<img width="1451" height="770" alt="image" src="https://github.com/user-attachments/assets/61d326c8-f65c-49fd-8013-06c60ffa7f99" />