# CivicPulse - Community Issue Reporting Platform

A full-stack application built with Spring Boot and React to help citizens report and track local civic issues.

## Tech Stack
* **Frontend:** React.js, Tailwind CSS, Redux Toolkit, Leaflet.js
* **Backend:** Spring Boot, Spring Security (JWT), MySQL
* **Infrastructure:** Docker Compose

## Quick Start
1. Ensure MySQL is running locally or use `docker-compose up -d` to spin up the database.
2. Update backend credentials in `backend/src/main/resources/application.properties`.
3. Run backend: `cd backend && mvn spring-boot:run`
4. Run frontend: `cd frontend && npm install && npm run dev`
