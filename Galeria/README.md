# Galeria Podróży — React Photo Gallery

A responsive travel photo gallery built with **React**, **Vite**, and **Bootstrap**. The application presents photos in three categories—mountains, sea, and city—and provides controls for filtering, previewing, adding, deleting, and marking photos as favorites.

The user interface is written in Polish.

## Table of contents

- [Project overview](#project-overview)
- [Features](#features)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Application architecture](#application-architecture)
- [Photo data model](#photo-data-model)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [How the application works](#how-the-application-works)
- [Styling and responsive layout](#styling-and-responsive-layout)
- [Current limitations and recommended fixes](#current-limitations-and-recommended-fixes)
- [Possible future improvements](#possible-future-improvements)

## Project overview

Galeria Podróży is a single-page React application for browsing a collection of travel photographs. Photos are initially loaded from a local JSON file. Users can narrow the gallery by category, open a larger photo preview, add new photos through a form, remove photos, and toggle a favorite state.

The application uses React components to separate the interface into reusable parts. Bootstrap provides the responsive grid, buttons, navigation, cards, modal dialogs, and offcanvas filter panel.

> **Data persistence:** The current implementation stores changes in React component state only. Added photos, deleted photos, and favorite selections are not saved to a database or browser storage. They are reset when the page is reloaded.

## Features

- **Photo gallery:** Displays photos as responsive Bootstrap cards.
- **Category filtering:** Filters photos by Mountains (`gory`), Sea (`morze`), or City (`miasto`), with an option to show all photos.
- **Photo preview:** Provides a Bootstrap modal intended to display a larger version of a selected photo.
- **Add a photo:** Opens a form for entering a title, category, image URL, alternative text, and description.
- **Delete a photo:** Removes a photo from the current gallery state.
- **Favorites:** The photo card includes a star control for toggling a photo's `favorite` value.
- **Offcanvas filters:** Provides an additional category-filter interface in a slide-in Bootstrap panel.
- **Responsive navigation:** Uses a collapsible Bootstrap navigation bar.
- **Responsive layout:** Uses Bootstrap's grid breakpoints to adapt the gallery to different screen sizes.
- **Photo count:** Shows the number of currently visible photos compared with the total number in state.

## Technology stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| React Hooks (`useState`) | Local component and application state |
| Vite | Development server and build tooling |
| JavaScript (ES modules) | Application logic |
| Bootstrap 5 | Responsive layout and UI components |
| Bootstrap Icons | Star icons used by the favorite control |
| JSON | Initial photo collection |

The supplied source imports Bootstrap CSS and JavaScript in `src/main.jsx`, and imports Bootstrap's `Modal` API in the add-photo component.

## Project structure

The uploaded source archive contains the following application files:

```text
src/
├── assets/
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── components/
│   ├── AddPhotoModal.jsx
│   ├── CategoryBar.jsx
│   ├── FiltersOffCanvas.jsx
│   ├── Footer.jsx
│   ├── Gallery.jsx
│   ├── Header.jsx
│   ├── Navbar.jsx
│   ├── PhotoCard.jsx
│   └── PhotoModal.jsx
├── data/
│   └── photos.json
├── dokumentacja/
│   └── egzamin.docx
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

### Main files

| File | Responsibility |
|---|---|
| `src/main.jsx` | Creates the React root, enables `StrictMode`, imports global styles and Bootstrap, and renders `App`. |
| `src/App.jsx` | Main application component. Holds the photo collection and selected category, derives the visible photos, and defines add/delete/favorite handlers. |
| `src/App.css` | Defines the primary theme color and small card and navigation styling adjustments. |
| `src/index.css` | Contains global styles and base layout rules. |
| `src/data/photos.json` | Supplies the initial photo records. |

### Components

| Component | Responsibility |
|---|---|
| `Navbar` | Main navigation with links to the gallery, categories, and footer. |
| `Header` | Page heading, introductory text, filter-panel trigger, and add-photo trigger. |
| `CategoryBar` | Displays category buttons and reports the selected category to the parent component. |
| `Gallery` | Iterates over the visible photo collection and renders a card for each photo. |
| `PhotoCard` | Displays a photo, title, category badge, description, favorite control, preview trigger, and delete button. |
| `PhotoModal` | Defines the larger photo-preview modal. |
| `AddPhotoModal` | Defines the form used to create a new photo. |
| `FiltersOffcanvas` | Displays category checkboxes in a Bootstrap offcanvas panel. |
| `Footer` | Displays the application footer and image-source note. |

## Application architecture

The application follows a component-based structure. `App.jsx` acts as the parent component and owns the main photo data and active category.

The general component hierarchy is:

```text
main.jsx
└── App
    ├── Navbar
    ├── Header
    ├── CategoryBar
    ├── Gallery
    │   └── PhotoCard (one for each visible photo)
    ├── Footer
    ├── AddPhotoModal
    └── FiltersOffcanvas
```

`PhotoModal` is a separate component intended for photo previews. See [Current limitations and recommended fixes](#current-limitations-and-recommended-fixes) for an issue in the current `Gallery.jsx` wiring.

### State management

The main state is managed in `App.jsx` with React's `useState` Hook:

- `zdjecia` — the complete photo collection, initialized from `photos.json`.
- `aktywnaKategoria` — the active category filter, initialized to `wszystkie` (all).

The `widoczne` collection is derived from these values. When the selected category is `wszystkie`, it contains every photo. Otherwise, it contains only photos whose `category` matches the selected category.

The parent component passes event handlers to child components through props. This is a simple example of **lifting state up**: the parent owns the data, while child components request changes through callback props.

## Photo data model

The initial data is stored in `src/data/photos.json`. Each photo follows this structure:

```json
{
  "id": 1,
  "title": "Morskie Oko o świcie",
  "description": "Tafla jeziora w Tatrach tuż przed wschodem słońca.",
  "category": "gory",
  "image": "https://picsum.photos/seed/morskie-oko/600/400",
  "imageLarge": "https://picsum.photos/seed/morskie-oko/1200/800",
  "alt": "Tafla jeziora w Tatrach tuż przed wschodem słońca.",
  "favorite": false
}
```

| Property | Type | Description |
|---|---|---|
| `id` | Number | Unique identifier used by React and photo actions. |
| `title` | String | Photo title. |
| `description` | String | Text displayed with the photo. |
| `category` | String | Category identifier: `gory`, `morze`, or `miasto`. |
| `image` | String | URL used for the gallery-card image. |
| `imageLarge` | String | URL intended for the larger photo preview. |
| `alt` | String | Alternative text for the image. |
| `favorite` | Boolean | Indicates whether the photo is marked as a favorite. |

The supplied sample image URLs use `picsum.photos`.

## Getting started

### Prerequisites

Install a current version of **Node.js** and npm. The project root should contain the Vite project manifest (`package.json`).

### Installation

1. Open a terminal in the project root directory.
2. Install the project dependencies:

   ```bash
   npm install
   ```

3. Start the Vite development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite in your terminal (commonly `http://localhost:5173`).

The uploaded archive contains the `src/` directory but does not include `package.json` or the lockfile. Therefore, the exact dependency versions and npm scripts cannot be confirmed from the supplied files. Use the scripts and dependencies defined in your actual project manifest.

### Dependencies to verify

The source code directly imports or uses:

- `react`
- `react-dom`
- `vite`
- `bootstrap`

The UI also uses Bootstrap Icons class names (`bi`, `bi-star`, and `bi-star-fill`). Make sure Bootstrap Icons is included in the project, because importing Bootstrap itself does not necessarily provide the icon font.

## Available scripts

The exact scripts depend on the `package.json` file, which was not included in the supplied archive. A typical Vite project provides commands such as:

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
```

Run `npm run` to see the scripts configured in your project. These commands are examples, not a verification of the current package configuration.

## How the application works

### 1. Displaying photos

`App.jsx` imports the initial records from `photos.json`. The `Gallery` component receives the visible records through the `zdjecia` prop and maps them to `PhotoCard` components.

### 2. Filtering by category

`CategoryBar` and `FiltersOffcanvas` both call the category-selection callback supplied by `App`. The selected category is stored in `aktywnaKategoria`, and the visible list is recalculated from the full collection.

### 3. Adding a photo

The header opens the add-photo modal. `AddPhotoModal` controls its form fields with `useState`. On submission, it prevents the browser's default form submission and calls `onDodaj` with the entered values.

`App.jsx` creates an ID and appends the new record to the photo collection. The new record starts with `favorite: false`.

### 4. Deleting a photo

The delete button in `PhotoCard` calls the callback passed down from `Gallery`. The parent component filters the matching record out of its state.

### 5. Marking favorites

`PhotoCard` displays a star based on the `favorite` property and provides an `onPrzelacz` callback. The intended parent handler changes the `favorite` value for the matching photo.

### 6. Opening a photo preview

`PhotoCard` has a button configured to open a Bootstrap modal whose ID is based on the photo ID. `PhotoModal.jsx` defines the corresponding modal markup and displays the larger image and description. The current `Gallery.jsx` wiring needs correction before this flow works as intended.

## Styling and responsive layout

Bootstrap provides most of the layout and component styling. The gallery uses responsive grid classes:

- `col-12` — one card per row on small screens.
- `col-md-6` — two cards per row on medium screens.
- `col-lg-4` — three cards per row on large screens.

`App.css` defines a shared primary color and a subtle hover effect for cards. `index.css` contains global styles. Bootstrap's navbar, modal, and offcanvas components provide the interactive layout patterns used by the application.

## Current limitations and recommended fixes

The following points were identified by inspecting the supplied source files. They are included so the documentation does not imply that unfinished behavior is already working.

1. **Incorrect modal import in `Gallery.jsx`:** The file imports `PhotoModal` from `./AddPhotoModal`, even though the photo-preview component is in `./PhotoModal`. It also renders that imported component for each photo. Import the actual preview component from `./PhotoModal` and render it for each photo.
2. **Missing `onPrzelacz` prop in `Gallery.jsx`:** `PhotoCard` receives an `onPrzelacz` callback, but `Gallery` does not currently accept that prop. `App.jsx` passes `onPrzelacz` to `Gallery`, so add it to the `Gallery` function parameters and forward it to each card.
3. **Add-photo modal is rendered in the wrong place:** `Gallery.jsx` currently renders a modal component inside the photo loop. The add-photo form is already rendered once by `App.jsx`; each photo should instead have its own `PhotoModal`.
4. **Empty collection ID edge case:** `Math.max(...zdjecia.map(...)) + 1` does not produce a useful ID when the collection is empty. Consider using a safer ID-generation strategy.
5. **Form validation:** The add-photo inputs do not currently have `required` validation. The consent checkbox is also not enforced. Add validation if these fields must be completed before submission.
6. **State updates:** The handlers in `App.jsx` use the current state value directly. Functional state updates (for example, `setZdjecia(previous => ...)`) are a safer approach when updates may be queued.
7. **No persistent storage:** Changes exist only in memory. Use `localStorage`, a backend API, or a database if photos should remain after a reload.
8. **Filter checkbox behavior:** In `FiltersOffCanvas`, each checkbox is checked when its category is active **or** when `wszystkie` is active. This makes every checkbox appear selected in the all-categories state, although the controls behave as individual category toggles. Consider using a radio group or revising the checked logic for clearer filtering behavior.
9. **Image URL validation and error handling:** The form accepts a text URL without checking its format or handling failed image loads. Consider validating URLs and adding an image fallback.

## Possible future improvements

- Persist photo records and favorites in `localStorage` or a backend.
- Add search by title and description.
- Add a dedicated favorites filter.
- Support editing existing photo details.
- Add pagination or lazy loading for larger collections.
- Validate image URLs and show a fallback when an image cannot load.
- Improve form validation and provide accessible success/error messages.
- Add automated tests for filtering, adding, deleting, and favorite actions.
- Add TypeScript interfaces for photo records and component props.

---

## License and image credits

No license information was included in the supplied source archive. Add the appropriate license details before distributing the project.

The footer in the application states that sample photos are loaded from [Picsum Photos](https://picsum.photos). Check the image provider's terms and the rights to any images added by users before publishing the gallery.
