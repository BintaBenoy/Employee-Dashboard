# Employee Dashboard (React + Vite)

Simple Employee Dashboard using React, React Router and Bootstrap.

Features
- Home (Dashboard) fetches users from https://jsonplaceholder.typicode.com/users and shows id, name, email.
- Employee Form page with local handling for Name, Designation, Location, Salary.
- React Router used for navigation.

Getting started
1. Install dependencies:

```powershell
npm install
```

2. Run development server:

```powershell
npm run dev
```

3. Open the URL printed by Vite (usually http://localhost:5173)

Project structure
- src/
  - components/
    - Navbar.jsx
    - EmployeeForm.jsx
    - EmployeeDashboard.jsx
  - App.jsx
  - index.js
  - App.css
- index.html
- package.json

Notes
- The form stores submissions locally in the component state; it does not send data to a backend.
- Uses Bootstrap CDN included in `index.html` for quick styling.
