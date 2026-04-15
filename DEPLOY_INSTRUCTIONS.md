# Deployment Instructions: Workzen on Vercel + Supabase

This guide will walk you through setting up your full-stack application using Supabase for the backend and Vercel for the frontend. No custom backend server is needed, making it perfect for your DBMS mini-project!

---

## Part 1: Setting up Supabase Database

1. **Create an account & project:**
   - Go to [Supabase](https://supabase.com/) and sign up.
   - Click **"New Project"**.
   - Input your project details (name, strong database password, and region) and create the project. Wait a few minutes for it to provision.

2. **Run the Database Schema:**
   - In your Supabase dashboard, go to the **"SQL Editor"** using the left-hand navigation menu.
   - Click **"New query"**.
   - Open the `SUPABASE_SCHEMA.sql` file provided in this repository, copy all the contents, and paste it into the SQL Editor.
   - Click the green **"Run"** button in the bottom right corner. This will create all your tables (client, freelancer, project, task, time\_log, invoice, payment) and setup the proper relations!

3. **Enable Email Authentication:**
   - Go to **"Authentication"** -> **"Providers"** in the left menu.
   - Ensure "Email" is enabled (it should be by default).
   - Under **"Authentication"** -> **"Configuration"** -> **"Sign URL"**, turn **off** "Confirm email" for easier testing if needed, though it's typically fine left on.

4. **Get your API Credentials:**
   - Go to **"Project Settings"** (the gear icon at the bottom of the left menu).
   - Select **"API"**.
   - Copy the **Project URL**.
   - Copy the **Project API keys** -> **`anon` `public`** key.

---

## Part 2: Local Connection and Testing

1. **Create the Environment File:**
   - In the root directory of your project (where `package.json` is located), create a file named `.env.local`.
   - Add the following variables using the credentials you copied above:
     ```env
     VITE_SUPABASE_URL=https://<your-project-id>.supabase.co
     VITE_SUPABASE_ANON_KEY=eyJ...<your-anon-key>...
     ```

2. **Run the Application:**
   - Open a terminal and run `npm install` to install all dependencies (including `@supabase/supabase-js`).
   - Run `npm run dev`.
   - Your local environment is now fully connected to the live Supabase PostgreSQL database! You can test logging in and out, creating records, and it will persist in your database.

---

## Part 3: Deploying Frontend to Vercel

1. **Push to GitHub (Recommended):**
   - Initialize a Git repository if you haven't already (`git init`).
   - Commit your code and push it to a new repository on GitHub.

2. **Connect to Vercel:**
   - Go to [Vercel](https://vercel.com/) and sign up with your GitHub account.
   - Click **"Add New"** -> **"Project"**.
   - Select your GitHub repository from the list and click **"Import"**.

3. **Configure Environment Variables in Vercel:**
   - Before clicking "Deploy", expand the **"Environment Variables"** dropdown on the configuration page.
   - Add the exact same variables you put in your `.env.local` file:
     - Name: `VITE_SUPABASE_URL` | Value: Your URL
     - Name: `VITE_SUPABASE_ANON_KEY` | Value: Your Anon Key

4. **Deploy:**
   - Click **"Deploy"**. Vercel will automatically build the React Vite application because of the included `vercel.json` and package settings.
   - In less than two minutes, your application will be live at a Vercel-provided URL!

### Authentication Note:
*To access the Admin views, sign up with an account and then manually change your `role` to `'admin'` inside your database (either in the Supabase Table Editor or via SQL: `UPDATE auth.users ...` or just add a user to a `users` table with 'admin'). The project is fully functional and ready to be demonstrated!*
