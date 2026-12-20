
BACK2YOU – LOST AND FOUND WEB APPLICATION

PROJECT DESCRIPTION

Back2You is a web-based Lost and Found platform designed to help students report lost and found belongings. It allows users to submit reports, browse available listings, and manage their own reports through an organized and user-friendly interface.

FEATURES

- User registration and login
- Submit lost and found item reports
- Browse lost and found listings
- View item descriptions and details
- Edit and delete personal reports
- Manage user profiles
- Public API integration
- Responsive user interface

TECHNOLOGY STACK

- Laravel – Backend framework
- React – Frontend library
- Inertia.js – Connects Laravel and React
- PostgreSQL – Database management system
- Tailwind CSS – Interface styling
- Vite – Frontend development and build tool

PREREQUISITES

Before installing the application, make sure you have the following:

- PHP
- Composer
- Node.js and npm
- PostgreSQL
- Git

INSTALLATION AND SETUP

1. Clone the Repository
git clone https://github.com/Regie-Burdeos/Back2You-Project.git
Navigate to the project folder:

cd Back2You-Project
2. Install Dependencies
Install PHP dependencies:

composer install
Install JavaScript dependencies:
npm install

3. Configure Environment
For Windows PowerShell, copy the environment file:
Copy-Item .env.example .env

Generate the application key:
php artisan key:generate

4. Configure the Database
Create a PostgreSQL database for the application.
Open the .env file and configure your database connection:

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=your_database_name
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password

Replace the values with your actual PostgreSQL credentials.
5. Run Database Migrations

php artisan migrate
6. Start the Application

Run the Laravel development server:
php artisan serve

In another terminal, start the frontend development server:
npm run dev

Open the application in your browser:
http://127.0.0.1:8000

RUNNING THE APPLICATION
Make sure both the Laravel server and Vite development server are running while using the application.

The application requires a working PostgreSQL connection to store and manage user accounts and item reports.

PROJECT STRUCTURE
- app/ – Backend logic, models, and controllers
- database/ – Migrations and database-related files
- resources/js/ – React frontend components and pages
- resources/views/ – Application view files
- routes/ – Application routes
- public/ – Public assets
- config/ – Application configuration

CONTRIBUTORS
- Regie A. Burdeos
- Princess Niña Dane S. Barruca
- Maerjun P. Riataza
- Kim Alwen P. Andig

IMPORTANT NOTES
- Do not share your .env file or database credentials.
- Make sure PostgreSQL is running before starting the application.
- Run npm run build when preparing production frontend assets.
