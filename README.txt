TREKRONERSPORET – deploy on Railway
===================================

These three files are all you need: index.html, server.js, package.json.

OPTION A – GitHub (button clicks, no terminal)
1. Create a free GitHub account (github.com).
2. Make a new repository, click "uploading an existing file", and upload
   index.html, server.js and package.json.
3. Go to railway.com -> New Project -> "Deploy from GitHub repo" -> pick the repo.
4. Railway detects Node.js and runs "npm start" automatically.
5. Open the service -> Settings -> Networking -> "Generate Domain".
   You now have a public link like https://trekronersporet-production.up.railway.app

OPTION B – Railway CLI (no GitHub)
1. Install Node.js (nodejs.org), then in a terminal:
      npm i -g @railway/cli
      railway login
2. In THIS folder:
      railway init          (give the project a name)
      railway up            (uploads and deploys these files)
      railway domain        (creates the public link)

NOTES
- Railway is usage-priced (free trial, then ~$5/month). Set a spending limit
  in the dashboard to be safe.
- Reports currently save on each visitor's own device. To make everyone share
  one list (and notify the crew), add a database + small API – Railway's
  one-click PostgreSQL is a natural fit for that next step.
