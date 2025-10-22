# Hospital Management System

A comprehensive web-based Hospital Management System with role-based access control.

## Features

- **Multi-Role Support**: Admin, Doctor, Patient, and Staff dashboards
- **Supabase Integration**: Authentication and database management
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Secure Access**: Role-based authentication and authorization

## User Roles

1. **Admin**: Manage doctors, patients, staff, appointments, and resources
2. **Doctor**: View patients, manage schedules, upload reports
3. **Patient**: Book appointments, view prescriptions, access medical history
4. **Staff**: Manage tasks, room allocations, assist with coordination

## Pages

- Landing page (index.html)
- Login page (login.html)
- Registration page (register.html)
- Admin Dashboard (admin-dashboard.html)
- Doctor Dashboard (doctor-dashboard.html)
- Patient Dashboard (patient-dashboard.html)
- Staff Dashboard (staff-dashboard.html)

## Setup

1. Replace Supabase credentials in `utils/supabase.js`
2. Set up database tables in Supabase
3. Deploy and access the application

## Technology Stack

- React 18
- Tailwind CSS
- Supabase
- Lucide Icons