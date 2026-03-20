# React-Based Virtualized Social Media Feed

This project is a React-based social media feed application with infinite scroll, UI virtualization, optimistic updates, post creation modal, image compression, error boundaries, dynamic profile routing, and full Docker support.

## Features

- Virtualized post feed using react-window
- Infinite scroll using react-infinite-scroll-component
- Skeleton loaders during fetch
- Optimistic like/unlike updates
- Create post modal
- Image preview before upload
- Client-side image compression exposed on `window.imageCompression`
- Toast notification on successful create
- Error boundary for each post card
- Dynamic profile route at `/profile/:userId`
- Mock backend using json-server
- Fully containerized with Docker and Docker Compose

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router
- React Query
- Zustand
- json-server
- Docker
- Docker Compose

## Setup without Docker

```bash
npm install
npm run server
npm run dev

Frontend runs on http://localhost:3000
Mock API runs on http://localhost:8000

Setup with Docker
docker-compose up --build

Frontend runs on http://localhost:3000
Mock API runs on http://localhost:8000

API Endpoints

GET /posts?_page=1&_per_page=5

PATCH /posts/:id

POST /posts

GET /users

GET /users/:id

Project Structure
src/
  api/
  components/
  hooks/
  pages/
  store/
  utils/
api/
  db.json
Dockerfile
docker-compose.yml
README.md

How the app works

The home page fetches paginated posts from the mock API.

Posts are rendered using a virtualized list to improve performance.

Infinite scroll loads more data when reaching the bottom.

The like button updates UI instantly using optimistic updates.

The create post modal allows a user to add a new post with an image preview.

Uploaded image is compressed in browser before submission.

Each post is wrapped with an Error Boundary to prevent total app crash.

User profile pages show posts for a specific user.

Environment Variables

Create a .env file based on .env.example

VITE_API_BASE_URL=http://localhost:8000

---
