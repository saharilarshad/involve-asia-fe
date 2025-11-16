This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



## Explanation


# Involve Asia Frontend (Next.js)

A **Next.js frontend application** for Involve Asia, designed with modular architecture, state management, and UI consistency using modern libraries.

---

##  Project Setup

Follow these steps to get started with the frontend application:

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd <your-frontend-folder>
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the Application

```bash
npm run dev
```

By default, the app runs at `http://localhost:3000`.

---

##  Explanation

This frontend project is structured for scalability, maintainability, and developer productivity. Key features include:

---

###  Axios Interceptor & Custom Response Shape

Axios is configured with interceptors to handle requests and responses,
ensuring all API responses follow a **custom, standardized data shape**.

---

###  Service Layer

All main API logic is separated into **`service.ts`** files, keeping components clean and making API requests reusable.

---

###  UI & Styling

* **UI components:** built using [**shadcn/ui**](https://ui.shadcn.com/) library.
* **Styling:** fully powered by **Tailwind CSS**, providing a modern and responsive design system.

---

###  State Management

* **Redux Toolkit** and **React Redux** are used for global state management.
* Enables consistent state handling across all components and pages.

---

###  Wrappers

The application wraps all components with:

* **Redux Provider** (for global state management)

---

###  Standard Notification Setup

Notifications are standardized using **Sonner**, providing consistent toast messages for success, error, or info states.

---

###  Running the Application

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to access the app.
