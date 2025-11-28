# Deployment Guide - Medinipur College BCA Portal

This is a **Single Page Application (SPA)** built with React and TailwindCSS. It does not require a Node.js backend to run; it compiles into static HTML, CSS, and JavaScript files.

## 1. Build the Project

Before deploying, you must generate the production build.

1.  Open a terminal in the project root.
2.  Run dependencies installation:
    ```bash
    npm install
    ```
3.  Run the build command:
    ```bash
    npm run build
    ```
4.  This will create a `dist/` (or `build/`) directory. This folder contains everything you need to deploy.

## 2. Deployment Options

### Option A: Vercel (Recommended)
1.  Create a [Vercel account](https://vercel.com).
2.  Install Vercel CLI (`npm i -g vercel`) or use the Web Dashboard.
3.  Run `vercel` in the project folder and follow the prompts.
4.  **Important**: A `vercel.json` file has been included to handle routing (so reloading `/faculty` doesn't cause a 404 error).

### Option B: Netlify
1.  Drag and drop the `dist/` folder into the Netlify Dashboard.
2.  Or connect your GitHub repo for auto-deployments.
3.  Ensure you add a `_redirects` file in the public folder with: `/* /index.html 200` to handle routing.

### Option C: Apache/Nginx (College Server)
If deploying on the college's own infrastructure:
1.  Upload the contents of the `dist/` folder to `/var/www/html/bca-portal`.
2.  **Nginx Configuration**: You must configure Nginx to redirect all 404s to `index.html` for React Router to work.
    ```nginx
    location / {
      try_files $uri $uri/ /index.html;
    }
    ```
3.  **Apache (.htaccess)**:
    ```apache
    <IfModule mod_rewrite.c>
      RewriteEngine On
      RewriteBase /
      RewriteRule ^index\.html$ - [L]
      RewriteCond %{REQUEST_FILENAME} !-f
      RewriteCond %{REQUEST_FILENAME} !-d
      RewriteRule . /index.html [L]
    </IfModule>
    ```

## 3. Admin Access
- The default Admin Code is configured in the source code (`pages/Admin.tsx`).
- **Current Passkey**: `arpan900`
- **Security Note**: Since this is a client-side app, this password is visible in the JS bundle. For high security, integrate a real backend authentication system later.

## 4. Updating Content
- Currently, changes made in the Admin Panel (adding notices, faculty) are stored in the browser's **current session memory**.
- If you reload the page, data resets to the defaults in `constants.ts`.
- **Permanent Changes**: To make changes permanent, a developer must update the `constants.ts` file with the new data and re-deploy the website.