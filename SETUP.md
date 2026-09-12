# 🚀 Setup Guide

Welcome to your new portfolio! Follow these steps to get your portfolio up and running locally.

## Prerequisites

- **Node.js**: Ensure you have Node.js (version 18 or higher) installed. Download it from [nodejs.org](https://nodejs.org/).
- **Git**: Ensure you have Git installed.

## 1. Installation

Open your terminal, navigate to the `huzefa-portfolio` folder, and run:

```bash
npm install
```

This will install all the necessary dependencies like Next.js, Framer Motion, and Three.js.

## 2. Start the Development Server

To see your website locally, run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see your new 3D cyberpunk portfolio!

## 3. Customize Your Information

All of your personal data is centralized in one file for easy editing.

- Open `src/lib/constants.ts`
- Update the following fields:
  - `name`: Your full name
  - `title`: Your professional title
  - `email`: Your contact email
  - `about`: A short paragraph about yourself
  - `skills`: Add or remove skills and adjust the percentage level
  - `projects`: Update the list of your projects
  - `education`: Update your educational background

## Troubleshooting

- **Error: Port 3000 is already in use**: If you see this, another application is using port 3000. You can run `npm run dev -- -p 3001` to start the server on port 3001.
- **Next.js Cache Issues**: If changes aren't showing up, delete the `.next` folder and run `npm run dev` again.
