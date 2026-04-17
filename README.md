# Hotel Room Reservation System

A smart room booking system for a hotel with 97 rooms across 10 floors, built as part of SDE-3 assessment.

## Features

- Book 1 to 5 rooms at a time
- Priority booking on the **same floor** first
- If not possible, automatically selects rooms with **minimum travel time**
- Travel time calculation:
  - Horizontal: 1 minute per adjacent room
  - Vertical: 2 minutes per floor (stairs/lift)
- Interactive hotel floor visualization
- Random occupancy generator for testing
- Clean and responsive UI

## Tech Stack

- React + Vite
- Tailwind CSS
- Lucide React (Icons)
- Custom hooks and utils for clean architecture

## Project Structure
src/
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks (useRoomBooking)
├── utils/          # Helper functions (roomUtils)
├── App.jsx
└── index.css


## How to Run Locally

```bash
cd frontend
npm install
npm run dev
Rules Implemented

Single guest can book max 5 rooms
Prefer rooms on the same floor
Minimize total travel time between first and last booked room
```