# Recycling Production Line Manager Ranking System

## Features
- MySQL schema with triggers
- 40 fake candidates using Faker.js
- AI evaluation prompts
- React + Mantine dashboard

## Setup

### Database
Run:
mysql -u root -p < sql/schema.sql

### Generate Candidates
cd backend
node generateCandidates.js

### Frontend
cd frontend
npm install
npm run dev
