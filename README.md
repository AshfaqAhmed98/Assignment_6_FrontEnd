# GearRent Frontend

The GearRent web application is the customer-facing storefront and role-based
workspace for an equipment rental platform. Customers discover and book
equipment, Owners manage listings and rental activity, and Admins oversee users,
inventory, and platform rentals.

## Technology

- Next.js App Router 16 and React 19
- TypeScript
- Tailwind CSS 4
- Base UI, Lucide icons, and Framer Motion

## Run locally

Requires Node.js/npm and the GearRent backend running locally.

```powershell
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The frontend uses
`http://localhost:5000` as its default API origin. To use a different backend,
set `NEXT_PUBLIC_API_URL` in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

The backend must be configured for authentication, database access, and any
integrations used by the features below. Password-reset emails require backend
SMTP settings; see [`../backend/README.md`](../backend/README.md).

## Pages and features

### Public storefront

| Page | What it displays and does |
| --- | --- |
| `/` | Home page with a hero slideshow, featured equipment, equipment categories, Why Choose Us, customer reviews, recently added listings, How It Works, About Us, and Contact Us sections. The About and Contact links scroll to home-page sections; they are not separate routes. |
| `/equipment` | Search approved equipment by title, category, or location. Filter by category, daily/weekly/monthly rental period, and BDT price range; sort by newest or price; view equipment available today; paginate results; and add or remove favorites when signed in as a Customer. |
| `/equipment/[id]` | View a listing’s images, description, location, owner, availability, rental terms, and daily/weekly/monthly rates. Customers can favorite a listing and start a booking. |
| `/login` | Sign in with email and password or Google, choose whether to remember the session, and request a password-reset email. A safe redirect parameter returns users to the page they originally requested. |
| `/register` | Create a Customer or Owner account with a profile image URL or image upload. Passwords must be at least six characters and include uppercase and lowercase letters. |
| `/reset-password` | Set and confirm a new password from the single-use link emailed to the account address. Links expire after one hour. |
| `/payment/success` | Verify a Stripe Checkout session and display whether payment was confirmed, is still processing, or failed/expired. |

### Booking and payment

Booking starts from an equipment listing. The booking dialog checks availability
for the selected dates, rental period, and quantity before opening Stripe
Checkout. The payment return page verifies status with the backend; a booking is
shown as confirmed only after the backend reports a paid status.

### Shared interface

- Public pages use the shared navigation and footer.
- The light/dark theme switch is available in the navigation and authentication
  screens. The selected theme is saved in browser storage.
- The layout adapts to mobile and desktop screens.

## Role-based dashboard

All dashboard pages require authentication. The dashboard loads the signed-in
user’s role and displays the matching overview and navigation. Unauthenticated
visitors are sent to sign in; role-restricted routes are gated in the frontend.
The backend also enforces authorization for protected API requests.

### Customer

| Route | Features |
| --- | --- |
| `/dashboard` | Customer overview with rental and account activity, quick links to browse equipment and view favorites, and recent activity. |
| `/dashboard/rentals` | Search bookings by equipment, filter by booking status, review dates, amount, payment status, and booking status, and paginate booking history. Customers can submit a 1–5 star review and comment for an eligible completed booking. |
| `/dashboard/favorites` | Search saved equipment, open listing details, and remove items from favorites. |
| `/dashboard/profile` | View and update account profile details and profile image. |

### Owner

| Route | Features |
| --- | --- |
| `/dashboard` | Owner overview of equipment inventory and approval status, upcoming/active/completed rentals, payment-pending activity, earnings, and rental-performance charts. Includes links to add equipment and manage listings. |
| `/dashboard/equipment` | View, search, and manage the Owner’s listings and approval statuses; open details, edit, or delete eligible listings. |
| `/dashboard/equipment/new` | Create an equipment listing with its description, category, location, quantity, rental pricing, terms, and photos. New listings are submitted for approval. |
| `/dashboard/equipment/[id]` | View details and approval status for the Owner’s listing. Approved listings can also be opened on the public storefront. |
| `/dashboard/equipment/[id]/edit` | Update a listing. Saving changes resubmits it for approval. |
| `/dashboard/equipment-rentals` | Review rental activity for the Owner’s equipment, including renter, dates, quantity, payment status, and booking status. |
| `/dashboard/profile` | View and update account profile details and profile image. |

### Admin

| Route | Features |
| --- | --- |
| `/dashboard` | Platform overview with user, equipment, booking, completed-rental, and revenue metrics; listing approval breakdown; and rental/revenue charts. |
| `/dashboard/users` | Search and filter accounts by role or status; change roles; suspend, restore, or reversibly delete accounts; and permanently purge an already-deleted account after confirming its email. The UI prevents changing/deleting your own account and suspending the last active Admin. |
| `/dashboard/all-equipment` | Search listings and owners, filter by approval status, approve or reject individual listings, approve all pending listings, inspect listing details, and delete eligible equipment. |
| `/dashboard/all-rentals` | Search platform rental activity by customer, Owner, or equipment; inspect booking/payment statuses and details; and cancel pending unpaid checkout reservations. Paid bookings are monitored here; refunds are handled through Stripe. |
| `/dashboard/equipment/[id]` | Open equipment details while reviewing the platform catalog. |
| `/dashboard/profile` | View and update account profile details and profile image. |

Admin accounts are assigned administratively; public registration only offers
Customer and Owner roles.

## Route summary

```text
/                              Home
/equipment                     Equipment search and filters
/equipment/[id]                Listing details and booking
/login                         Sign in and password-reset request
/register                      Customer/Owner registration
/reset-password                Set a new password from an email link
/payment/success               Stripe payment status
/dashboard                     Role-specific dashboard overview
/dashboard/rentals             Customer booking history and reviews
/dashboard/favorites           Customer saved equipment
/dashboard/profile             Shared profile management
/dashboard/equipment           Owner listings
/dashboard/equipment/new       Owner listing creation
/dashboard/equipment/[id]      Owner/Admin listing details
/dashboard/equipment/[id]/edit Owner listing editing
/dashboard/equipment-rentals   Owner rental activity
/dashboard/users               Admin user management
/dashboard/all-equipment       Admin inventory management
/dashboard/all-rentals         Admin platform rental activity
```

## Project structure

```text
public/          Images and other static assets
src/app/         App Router pages, dashboard routes, and global styles
src/components/  Shared layout, theme, equipment, contact, and UI components
src/data/        Frontend data and equipment display helpers
src/features/    Feature-specific modules
src/hooks/       Shared React hooks
src/lib/         API clients and authentication helpers
src/types/       Shared TypeScript types
src/utils/       Shared utilities
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |

## Deployment and configuration

Set `NEXT_PUBLIC_API_URL` to the public HTTPS origin of the backend when
deploying. The backend must allow the deployed frontend origin for API and
authentication requests. Configure SMTP on the backend to enable password reset
and other email features.

Only public configuration belongs in `NEXT_PUBLIC_*` variables. Keep database
credentials, authentication secrets, payment credentials, and email credentials
in the backend environment.
