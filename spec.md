# Free Games Hub

## Current State
New project with no existing application logic. Scaffolded Motoko backend and empty React frontend.

## Requested Changes (Diff)

### Add
- A game catalog/library app that lists free-to-play PC and mobile games
- Game cards with title, platform (PC/Mobile), genre, cover image, and a "Play Free" button
- Homepage with a hero/featured game section and a game grid
- Navigation with tabs: All, PC Games, Mobile Games
- Genre and platform filter dropdowns
- Featured game carousel/banner
- Sidebar with category/genre navigation
- Search functionality for game titles
- Sample game data (titles, genres, platforms, descriptions)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Store game data (title, description, genre, platform, imageUrl, isNew, isFeatured) in Motoko
2. Backend: Expose query functions to list all games, filter by platform/genre, get featured games
3. Frontend: Build main layout with dark gaming theme (navy/dark bg, pink + cyan accents)
4. Frontend: Hero banner with featured game
5. Frontend: Game grid with cards (cover image, title, genre, platform badge, Play Free button)
6. Frontend: Filter/search controls
7. Frontend: Responsive layout for PC and mobile
