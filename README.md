# Minimal Scroll Restore Bug Reproduction

A minimal reproduction for a scroll-restore bug in prosemirror-view.

## Running the App

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser and navigate to the URL shown in the terminal

## Reproducing the Bug

1. Resize the browser window so there is a vertical scrollbar
2. Switch between "Content 1" and "Content 2" tabs
3. Observe that the browser's scroll position changes as you switch

> [!NOTE]
> This bug only happens in browsers that does not support the `overflow-anchor` CSS property.
