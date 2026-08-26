# Travel Unbounded

A full-stack travel company website built for the **Travel Unbounded — Full Stack Web Developer Assignment (Phase 1)**.

Live demo: _Add your Vercel URL here after deployment_

GitHub: _Add your repository URL here_

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | **Next.js 15** (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | MongoDB Atlas (via official `mongodb` driver) |
| Deployment | Vercel (recommended) |
| Images | Unsplash (remote URLs) |

## Features

- **Home** — Hero banner, India & International destination cards with dummy pricing
- **About** — Company story, office locations (Bengaluru, Kochi, Nairobi), Why Choose Us
- **Contact** — Booking enquiry form with client + server validation
- **API** — `POST /api/enquiry` saves to MongoDB; `GET /api/enquiry` lists submissions (bonus admin page at `/admin`)
- **Responsive** — Mobile, tablet, and desktop layouts
- **SEO** — Per-page titles and meta descriptions

## Project Structure

```
travel-unbounded/
├── app/
│   ├── page.tsx              # Home
│   ├── about/page.tsx        # About
│   ├── contact/page.tsx      # Enquiry form
│   ├── admin/page.tsx        # Bonus: view submissions
│   ├── api/enquiry/route.ts  # POST + GET API
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── DestinationCard.tsx
│   ├── DestinationGrid.tsx
│   └── BookingForm.tsx
├── data/
│   ├── destinations.ts       # Static destination data
│   └── site.ts               # Offices, country codes, values
├── lib/
│   ├── mongodb.ts            # DB connection (cached)
│   └── validation.ts         # Server-side validation
└── types/
    └── index.ts
```

## Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB Atlas free cluster ([create one here](https://www.mongodb.com/cloud/atlas))

## Local Setup

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd travel-unbounded
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy the example file and fill in your MongoDB connection string:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/travel-unbounded?retryWrites=true&w=majority
   MONGODB_DB=travel-unbounded
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

5. **Test the enquiry form**

   - Go to `/contact`
   - Fill in the form and submit
   - Verify data in MongoDB Atlas → Browse Collections → `enquiries`
   - Or visit `/admin` to see submissions in a table

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB Atlas connection string |
| `MONGODB_DB` | No | Database name (default: `travel-unbounded`) |

> Never commit `.env.local` or real credentials to GitHub.

## Deployment (Vercel)

1. Push code to a public GitHub repository
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Add environment variables (`MONGODB_URI`, `MONGODB_DB`) in Vercel project settings
4. Deploy — Vercel auto-detects Next.js
5. In MongoDB Atlas → Network Access, add `0.0.0.0/0` (or Vercel's IP range) so the deployed app can connect
6. Test form submission on the live URL end-to-end

## API Reference

### `POST /api/enquiry`

**Request body:**

```json
{
  "fullName": "Jane Doe",
  "countryCode": "+91",
  "contactNumber": "9876543210",
  "email": "jane@example.com",
  "dateOfTravel": "2026-12-01",
  "numberOfPeople": 2,
  "hotelCategory": "Deluxe",
  "numberOfChildren": 1,
  "destination": "kerala"
}
```

**Success (201):**

```json
{
  "success": true,
  "message": "Thank you! Our travel expert will contact you within 24 hours."
}
```

**Validation error (400):**

```json
{
  "success": false,
  "message": "Validation failed. Please check your input.",
  "errors": { "email": "Enter a valid email address." }
}
```

### `GET /api/enquiry` (bonus)

Returns the 50 most recent enquiries. Powers the `/admin` page.

## Assumptions & Notes

- **Router choice:** App Router (`/app` directory) — not Pages Router
- **Pricing:** All prices are dummy/static data in `data/destinations.ts`
- **Phone input:** Custom country-code dropdown + numeric input (no external library) — keeps dependencies minimal
- **Admin page:** Included as a bonus (`/admin`); not password-protected (would add auth in production)
- **Images:** Hotlinked from Unsplash; configured in `next.config.ts` remote patterns
- **No real email notifications:** Success message is shown in the UI only

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

Built as a coding assignment submission.
