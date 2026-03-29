# Etrack Management System – Backend Documentation

## Overview
This is the backend API for the Etrack Management System. It provides RESTful endpoints for managing devices, floors, admins, and reports, with real-time updates and file upload/email features.

## Directory Structure
- `controller/` – Business logic for each resource
- `modals/` – Mongoose schemas
- `routers/` – Express routers for each resource
- `public/` – Static assets (e.g., admin images)
- `docs/` – Project documentation (this file)

## Technology Stack
- Node.js, Express, MongoDB, Mongoose, Socket.io, JWT, Multer, Nodemailer

## Setup & Installation
```bash
cd Etrack_Backend
npm install
npm start
```
- Runs on port 3000 by default
- Configure MongoDB connection in `index.js`

## Main Features
- RESTful API for device, floor, admin, and report management
- MongoDB for data storage
- Real-time updates via Socket.io
- File uploads (admin images) via Multer
- Email notifications via Nodemailer

## API & Routing
- `/device` – Device management
- `/floor` – Floor and device mapping
- `/admin` – Admin management
- `/report` – Report management

## Usage
- Start the backend before the frontends.
- Ensure MongoDB is running and accessible.

## Contribution
- Contributions: Fork, branch, PR.

## Author
- Main author: Phani 