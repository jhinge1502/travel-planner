# Travel Planner

A multi-page Next.js + Tailwind app for organizing trips with day-by-day itineraries, packing checklists, and budget tracking. Data lives in client-side state (React Context) — no database.

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- lucide-react for icons
- React Context + useReducer for state

## Pages (6 routes)

| Route                  | Purpose                                              |
|------------------------|------------------------------------------------------|
| `/`                    | Dashboard — trip cards, stats, "Create Trip" CTA     |
| `/new-trip`            | Form to create a trip                                |
| `/trip/[id]`           | Trip overview with metadata and summary stats        |
| `/trip/[id]/itinerary` | Day-by-day activity planner                          |
| `/trip/[id]/packing`   | Categorized packing checklist with progress bar      |
| `/trip/[id]/budget`    | Expense tracker with category breakdown              |

## Data Model

```
Trip { id, name, destination, startDate, endDate, coverImage?, budget?, createdAt }
Activity { id, tripId, dayNumber, title, time?, notes? }
PackingItem { id, tripId, name, category, packed }
BudgetItem { id, tripId, description, amount, category }
```

## Visual Style
- **Palette**: Teal-500/600 primary, amber-400 accent, slate grays
- **Fonts**: Inter (body) + Playfair Display (headings)
- **Components**: Rounded cards, subtle shadows, generous whitespace, hover lift effects
- **Icons**: lucide-react

## State Management
- Single React Context + useReducer wrapping the app in root layout
- Custom useTrips() hook with convenience functions
- Seed data with one pre-populated example trip
