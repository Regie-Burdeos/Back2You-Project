BACK2YOU

IT 110 - Web Systems and Technologies | 1st Semester A.Y. 2025-2026 | Caraga State University

GROUP MEMBERS: REGIE A. BURDEOS , PRINCESS NINA DANE BARUCCA, MAERJUN RIATAZA, KIM ALWIN ANDIG

Back2You is a lost-and-found web app for CSU students. A student who lost something posts a report, and a student who found something posts one too. Back2You compares the reports, suggests possible matches, and tells both students. Before any contact details are shared, the two students check each other through a short message, so the item goes back to its real owner.

The app also has a story page that uses weather and campus map data to show when and where things get lost around campus.

Tech stack: Laravel 12 (PHP), Inertia.js, React (TypeScript), Tailwind CSS, Vite, PostgreSQL, Leaflet (maps).


FEATURES

- Accounts: register, log in and log out. Pages that need an account are protected.
- Lost and found reports: create, view, edit and delete reports, with an optional photo. Students can change or delete only their own reports.
- Filters and pagination: browse 12 reports per page, and filter by lost or found, category, status or a search word.
- Place picker: choose a CSU campus building from a saved list, or search for any other place.
- Map: see where reports were made on a map.
- Weather: each report keeps the rainfall of its date (dry, rainy or heavy rain).
- Matching: new reports are compared with open reports of the opposite type, and similar ones are saved as possible matches.
- Notifications: both students are told when a possible match is found or when a message arrives, with an unread count.
- Verification messages: a student sends a message describing a detail only the real owner or finder would know. The other student reads it and confirms or rejects it.
- Contact details: the other student's name and email appear only after the match is confirmed.
- Mark as returned: after the item is handed over, either student marks the report as returned.
- Dashboard: each student's own numbers, such as reports, open items, returned items and waiting matches.
- Story page: a public page that tells the story of lost items at CSU in four sections: the days, the places, the things and back home.


REQUIREMENTS

Install these first:

- PHP 8.2 or newer. Check with php -v
- Composer 2.x (https://getcomposer.org)
- Node.js 20 or newer, with npm (https://nodejs.org)
- PostgreSQL 14 or newer, with pgAdmin. Remember the postgres password you set during installation.
- Git, any version, to clone the repository

Enable the PostgreSQL driver in PHP. Open php.ini (for XAMPP: C:\xampp\php\php.ini) and make sure these lines do NOT start with a semicolon:

    extension=pdo_pgsql
    extension=pgsql
    extension=intl

Restart your terminal afterwards.


SETUP INSTRUCTIONS
1. Clone the repository

Open a terminal and run:

    git clone https://github.com/Regie-Burdeos/Back2You-Project.git
    cd Back2You-Project

2. Install dependencies

    composer install
    npm install

3. Create the database

Open pgAdmin, right-click Databases, then Create, then Database, and name it:

    back2you

4. Configure the environment file
Create the .env file by copying the example.
Windows (PowerShell):

    copy .env.example .env

Mac / Linux:

    cp .env.example .env

Open .env and set these values:

    APP_NAME=Back2You
    APP_ENV=local
    APP_KEY=
    APP_DEBUG=true
    APP_URL=http://localhost:8000

    DB_CONNECTION=pgsql
    DB_HOST=127.0.0.1
    DB_PORT=5432
    DB_DATABASE=back2you
    DB_USERNAME=postgres
    DB_PASSWORD="your_password"

NOTE:

- Replace your_password with your own PostgreSQL password. Keep the double quotes, especially if the password contains #, $ or spaces.
- DB_DATABASE must match the database name you created in pgAdmin exactly.
- Delete any other DB_ lines that are still set to sqlite, and make sure there is only one DB_PASSWORD line.
- Never commit your .env file. It is already ignored by Git.

Generate the application key:

    php artisan key:generate

5. Create the tables

    php artisan migrate
    php artisan storage:link

The storage:link command lets uploaded photos show on the site.

6. Load the campus places

    php artisan db:seed --class=PlaceSeeder
    php artisan places:import

PlaceSeeder saves a small starter list of CSU buildings, so the place picker works even without internet. The places:import command then asks OpenStreetMap for the real list of named campus buildings, and needs an internet connection.

NOTE: the free OpenStreetMap servers sometimes refuse or answer slowly. If places:import says OpenStreetMap could not be reached, the starter list is still saved. Wait a few minutes and run it once more with:

    php artisan places:import --force

Do not run it many times in a row.

7. (Optional) Load sample data

For a demo, or to see the story page filled in:

    php artisan db:seed --class=SampleDataSeeder

This creates 8 sample students and about 186 sample reports from the last 60 days. Every sample report is marked as sample data, and the weather numbers come from Open-Meteo. The data is random, with no pattern built between rain and lost items.

You can log in as any sample student:

    Email:    sample1@sample.back2you.test
    Password: password

Use sample1 to sample8 in the email. To make your own account instead, just register on the site.

To remove the sample data later, open php artisan tinker and run:

    App\Models\Report::where('is_sample', true)->delete();
    App\Models\User::where('email', 'like', '%@sample.back2you.test')->delete();

8. Start the server

You need two terminals open at the same time, both inside the project folder.

Terminal 1 (Laravel backend):

    php artisan serve

Terminal 2 (Vite, which compiles the React pages and CSS):

    npm run dev

Then open a browser and enter: http://127.0.0.1:8000

Use the same address every time. localhost and 127.0.0.1 count as different sites to the browser, so logging in on one does not log you in on the other.

Alternative without the second terminal: run npm run build once, then only php artisan serve. Run npm run build again after any change to the CSS or React files.


HOW TO TRY IT

You need two accounts, because a student's own reports are never matched with each other. Use two different browsers, or one normal and one private window.

1. Account 1: register and post a Lost report, for example a black wallet with the category Wallet.
2. Account 2: register and post a Found report with the same category, a similar name and the same place.
3. Both accounts get a notification. Open Matches to see the possible match and its percentage.
4. One student sends a message describing a detail only the real owner or finder would know. The other student reads it and clicks Confirm or Reject.
5. After confirming, both students see each other's name and email. When the item is handed over, click Mark as returned.
6. Open the Story page to see the data in the four sections.


APIS USED

All of these are free and need no API key. Each one is called from the Laravel backend with Laravel's HTTP client.

- Open-Meteo Historical Weather
  Used for: the rainfall on the date of each report.
  Saved for: 30 days, because past weather never changes.
  If it fails: the report still saves and shows weather as not available. A daily command fills it in later.

- OpenStreetMap Overpass
  Used for: the list of named CSU campus buildings.
  Saved for: 7 days, because buildings rarely change.
  If it fails: the app tries a second server, then uses the places already saved.

- OpenStreetMap Nominatim
  Used for: searching for places that are not on the campus list.
  Saved for: 24 hours.
  If it fails: the app shows saved campus places, and the student can type the place by hand.

Nominatim is limited to one request per second for the whole app, and a search only runs when the student presses the search button. Story statistics are saved for 5 minutes.


SCHEDULED COMMANDS

- php artisan places:import --force refreshes the campus places. It runs on Mondays at 3:00 AM.
- php artisan weather:fill adds weather to reports that do not have it yet. It runs daily at 4:00 AM.

See the schedule with:

    php artisan schedule:list

To run it while you work, keep this open in a terminal:

    php artisan schedule:work


USEFUL COMMANDS
- php artisan migrate:status shows which migrations have run.
- php artisan route:list lists every route.
- php artisan perf:measure times the main pages and counts their database queries.
- php artisan weather:fill fills in missing weather.
- php artisan config:clear clears saved settings after editing .env.
- php artisan migrate:fresh deletes everything in the database and builds the tables again.


PROJECT STRUCTURE
- app/Models: Report, ReportMatch, Place and User.
- app/Http/Controllers: reports, matches, notifications, places, story, dashboard and map.
- app/Services: matching, weather, campus places, place search and story statistics.
- app/Console/Commands: place import, weather fill and performance measuring.
- database/migrations: the database tables.
- database/seeders: the campus place list and the sample data.
- resources/js/pages: one React page for each screen.
- resources/js/components: the sidebar, the place picker, the map and other shared parts.
- routes/web.php: the website addresses.


TROUBLESHOOTING
Problem: could not find driver.
Fix: enable extension=pdo_pgsql and extension=pgsql in php.ini, then restart the terminal.

Problem: The "intl" PHP extension is required.
Fix: enable extension=intl in php.ini, then restart the terminal.

Problem: the site is blank or white.
Fix: make sure npm run dev is running, then press Ctrl + F5. Press F12 and read the red text in the Console.

Problem: Page not found: ./pages/...
Fix: a page file is missing or named differently from the one the backend opens.

Problem: uploaded photos do not show.
Fix: run php artisan storage:link.

Problem: you get logged out when clicking around.
Fix: use only one address, http://127.0.0.1:8000, every time. Then run php artisan config:clear.

Problem: "Nothing to migrate", but tables are missing.
Fix: the .env is still pointing at SQLite. Fix the DB_ lines, then run php artisan config:clear.

Problem: places:import says OpenStreetMap could not be reached.
Fix: wait a few minutes and run it once more with --force. The starter list still works.

Problem: weather says not available.
Fix: run php artisan weather:fill when you have internet.

Problem: PowerShell breaks a command that has quotes in it.
Fix: put double quotes outside and single quotes inside, or open php artisan tinker and type the line there.

Problem: you pulled new code and something broke.
Fix: run composer install, npm install, php artisan migrate and php artisan config:clear.


CREDITS
- Weather data by Open-Meteo.com (https://open-meteo.com/).
- Map and place data (c) OpenStreetMap contributors (https://www.openstreetmap.org/copyright).
- Built with Laravel, Inertia.js, React, Tailwind CSS and Leaflet.

WORK DISTRIBUTION

- REGIE A. BURDEOS - Project Lead and QA: [fill in].
- REGIE A. BURDEOS & KIM ALWIN ANDIG - Technical Lead (Backend): [fill in].
- PRINCESS NINA DANE BARUCCA & MAERJUN RIATAZA - Technical Lead (Frontend): [fill in].
- PRINCESS NINA DANE BARUCCA - Documentation and Styling Lead: [fill in].
