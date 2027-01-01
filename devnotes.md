Notable issues


### W10: "Lattice (WIP 4)"

**Demo Link:** [ash-iol.github.io/lattice/versions/w10](https://ash-iol.github.io/lattice/versions/w10)

**Update overview:**

This update builds upon the previous updates, including bug fixes, custimization options for drawing, drawing history management, and more.

**How to test:**

Simply open the website and mess around with the settings panel to the right, and the cursor options panel in the top left corner. Click around, see what you can do! To test what this specific update adds: 

- 

**New changes from previous week:**

- Added circular maze
- Uses fast array-based binary tree + bitmasks to run operations
- Struggles:
  - Pointer traversal with tree indices was difficult and caused a lot of bugs
  - Drawing the maze took a lot of iterations, finding the exact positions and drawing arcs and lines.
  - 

**Bug Fixes**:

- Cursor bar no longer clips outside the screen when the drawing-tool-options opens
- Reset for cursor and background overlap with each other and that is fixed by changing the binding.
- Grabbing cursor bar no longer triggers cursor events elsewhere

**And currently in this version you will also see a toggle option that has a circle for its icon, it is planned to be complete idn the future and doesn't current work. It's to toggle the pressure for the drawing tool.**