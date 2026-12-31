# Staybnb

[![CI](https://github.com/juan-gouveia/jg-abnbclone/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/juan-gouveia/jg-abnbclone/actions/workflows/ci.yml)

A website for finding places to stay in Miami, inspired by Airbnb. You can filter stays, sort them by price, see them on a map and work out the cost of a booking.

**[View the demo](https://staybnb-jg.vercel.app)** · [Leer en español](README.md)

![A tour of Staybnb: searching for an apartment, opening it and going back to the catalogue without losing the search](docs/demo.gif)

> This is a frontend practice project with no connection to Airbnb. The stays and hosts are fictional, and no bookings are processed.

## What you can do

- **Search** stays by title, with results that change as you type on the home page.
- **Filter** by category: beach, apartment, room or mountain.
- **Sort** the catalogue by price and see the results on a Google map.
- **Share a search**: the filters and sort order are stored in the page address, for example `/catalog?query=loft&category=Apartment`.
- **View the details** of each stay: photo gallery, rating, host and amenities.
- **Work out the total** for the nights you pick on the calendar. You can also choose 1 to 4 guests, which doesn't change the price.
- **Simulate a booking** and see a summary with the dates, guests and total.
- **Go back to the results** without losing your search, category or sort order.

![Staybnb catalogue sorted by price, with a “Map unavailable” message in place of the map](docs/catalogo.png)

> The images say “Map unavailable” because they were taken without a Google Maps key. To see the map, [add your own](#map-optional).

![Details of a stay on Staybnb, with four nights selected on the calendar and their total](docs/detalle.png)

<img src="docs/detalle-movil.png" alt="Details of a stay on Staybnb on a phone" width="280">

## Built with

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. The calendar uses React DayPicker, the icons are from Lucide and the map uses the Google Maps API.

## Running it locally

You need Node.js 20.9 or later.

```bash
git clone https://github.com/juan-gouveia/jg-abnbclone.git
cd jg-abnbclone
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Map (optional)

To turn it on, create a `.env.local` file in the root folder with a key that has access to the Maps JavaScript API:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
```

The key is visible in the browser, so it's best to restrict it to your domain and that API in Google Cloud. Without it, the rest of the site works and the catalogue shows a message in place of the map.

### Tests

```bash
npm test
```

The tests use Vitest and Testing Library, and need Node.js 22.22.2 or later. GitHub Actions runs them, along with the linter and the build, on every pull request.

## Project structure

| Folder | Contents |
|---|---|
| `app/` | The pages: home, `/catalog` and `/rooms/[id]` |
| `components/` | Search box, filters, cards, map, gallery and booking |
| `data/` | The 10 sample stays and 3 sample hosts |
| `lib/` | Filters, search URLs and night counting |
| `types/` | Shared TypeScript types |

## Technical decisions

- **The search and sort order live in the URL.** They survive a page reload and a visit to a stay, and can be sent as a link.
- **Each stay knows where you came from.** The card adds the origin to the stay's address, and the page validates it: the back button can only lead to the home page or the catalogue, never to another website.
- **The map is optional.** You can try the project without creating a Google Cloud account.

## Challenges and lessons learned

- **The back button lost the search.** It chose where to go using `document.referrer`, which doesn't change as you move around inside the app, so it could lead to the catalogue without any filters. The origin now travels in the URL. *Lesson: in a single-page app, the browser doesn't record every page change as a new visit.*
- **A malformed address broke the stay page.** The page checked that the return address was internal, but a value such as `?from=http://` caused an error before that check ran. It is now discarded, and the button leads to the catalogue. *Lesson: before validating external data, make sure it can be read.*

## How it was made

I built this project with a coding agent. Before creating each page, I wrote its requirements and the code rules in [`context.md`](context.md). The commit history reflects that order: first the instructions, then the development.

## Limitations

- Bookings are simulated: you see a confirmation, but nothing is processed.
- The data is local, and loading on the home and stay pages is simulated: there is no backend.
- The automated tests cover the filters, URLs, night counting, booking and user menu, not the whole interface.

## Author

Juan Gouveia · [GitHub](https://github.com/juan-gouveia)
