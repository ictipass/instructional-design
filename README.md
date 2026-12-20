# ITF Instructional Design System (IDS)

Digital platform developed for the **Industrial Training Fund (ITF)** to support organizational training needs identification, performance gap analysis, instructional programme development, training delivery support, and post-training evaluation.

> **Phase One — Part 1:** Project initialization, technical foundation, PostgreSQL + Prisma 7 configuration, official ITF branding, Light/Dark/Gray themes, and the public landing page.

## Technology Stack

- **Framework:** Next.js 16 (App Router, `src/` directory, Turbopack)
- **Language:** TypeScript (strict mode, relative imports)
- **Styling & UI:** Tailwind CSS v4, shadcn/ui (Radix primitives), Lucide React
- **Theming:** `next-themes` (`light`, `dark`, `gray` persisted in `localStorage`)
- **Database:** PostgreSQL + Prisma ORM 7 (`@prisma/adapter-pg` + `pg`)

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` (or update the existing `.env`) with your local PostgreSQL credentials and ensure the `instructional_design_system` database exists in pgAdmin:

   ```env
   DATABASE_URL="postgresql://postgres:your_password_here@localhost:5432/instructional_design_system?schema=public"
   ```

3. **Generate Prisma 7 Client:**

   ```bash
   npm run db:generate
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

5. **Verify database health endpoint:**

   Request `GET /api/health` (`http://localhost:3000/api/health`).
   - Returns HTTP `200` when PostgreSQL is reachable and configured.
   - Returns HTTP `503` with a safe diagnostic message (without exposing credentials) when PostgreSQL is not yet configured or unreachable.

## Scripts

- `npm run dev` — Start Next.js development server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint checks
- `npm run typecheck` — Run TypeScript type check (`tsc --noEmit`)
- `npm run db:validate` — Validate `prisma/schema.prisma`
- `npm run db:generate` — Generate Prisma 7 Client to `src/generated/prisma`

## Prisma 7 Configuration Note

Prisma 7.10.1 reads CLI datasource settings from `prisma7.config.ts` and uses the `prisma-client` generator outputting to `src/generated/prisma` along with the `@prisma/adapter-pg` driver adapter in `src/lib/prisma.ts`.
