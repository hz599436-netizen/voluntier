Voluntier — Volunteer Coordination Platform

A full-stack web application that connects nonprofits/organizations with volunteers. Organizations post volunteer opportunities, volunteers browse and sign up (with automatic waitlisting), log their hours, and organizations review and approve those hours. An impact dashboard shows verified hours by category, monthly trends, and top volunteers.


Tech stack

Backend :  Node.js, Express.js, PostgreSQL, JWT auth, bcrypt for passwords, morgan for logging, express-validato
Frontend : React + Vite, React Router, Axios, Recharts
Pattern : MVC 
          models handle data, controllers handle logic, React handles views 


Folder structure

voluntier-project/
├── client/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Browse.jsx
│   │   │   ├── CreateOpportunity.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── MyShifts.jsx
│   │   │   ├── Register.jsx
│   │   │   └── VerifyHours.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── server/
│   ├── database/
│   │   └── schema.sql
│   ├── node_modules/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── dashboardController.js
│   │   │   ├── hoursController.js
│   │   │   ├── opportunityController.js
│   │   │   ├── ratingController.js
│   │   │   └── signupController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── logger.js
│   │   │   ├── roleMiddleware.js
│   │   │   └── validate.js
│   │   ├── models/
│   │   │   ├── hoursModel.js
│   │   │   ├── opportunityModel.js
│   │   │   ├── ratingModel.js
│   │   │   ├── signupModel.js
│   │   │   └── userModel.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── dashboardRoutes.js
│   │   │   └── ... (opportunityRoutes.js, signupRoutes.js, hoursRoutes.js, ratingRoutes.js)
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
└── README.md


Getting it ruuning

1. Prerequisites
node.js
postgreSQL
2. Database
psql -U postgres
CREATE DATABASE voluntier;
\q

psql -U postgres -d voluntier -f server/database/schema.sql
3. Backend
cd server
npm install

Create .env in server/:

PORT=5000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/voluntier
JWT_SECRET=your_random_secret

start:
npm run dev

Runs at http://localhost:5000.

4. Frontend
cd client
npm install
npm run dev

Runs at http://localhost:5173

5. First acoount
Register at http://localhost:5173/register as a volunteer or organization.


Core features

Authentication

Sign up and login with hashed passwords
JWT-based sessions
Role-based access (volunteer / organization / admin)
Organization accounts require admin approval

Organizations

Create, edit, and delete opportunities (title, description, location, category, skills, capacity, date/time)
Can only edit/delete their own posts
Review and approve volunteer hours

Volunteers

Browse and filter opportunities by category
One-click sign up with automatic waitlisting
Cancel signups (promotes next waitlisted volunteer)
Log hours against completed shifts 

Dashboard (orgs & admins)

Total verified hours and opportunities
Hours by category (bar chart)
Monthly trends (line chart)
Top volunteers leaderboard


Database

Five main tables: users, opportunities, signups, hours_log, notifications.

Full schema in server/database/schema.sql.


