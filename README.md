# IVOverflow

IVOverflow is a full-stack question-and-answer platform for developers.

It includes:
- a `backend` app built with Node.js, Express, MongoDB, and Mongoose
- a `frontend` app built with React and Vite

Main features:
- login with JWT authentication
- create questions with tags/categories
- browse questions
- search questions by tags
- open a question details page
- add answers
- upvote and downvote answers

## Project Structure

```text
IVtech/
  backend/
  frontend/
  README.md
```

## Prerequisites

Make sure these are installed on the computer:

- Node.js 18+ recommended
- npm

There is also a [requirements.txt] file in the project root with the general environment requirements.

Important:
- the actual project dependencies are installed from `package.json`
- the exact dependency versions are locked by `package-lock.json`
- this is what makes installation faster and more consistent 
- MongoDB access

## Backend Setup

Open a terminal:

```powershell
cd backend
npm install
```

Start the backend:

```powershell
npm.cmd start
```

Backend default URL:

```text
http://localhost:3000
```

Health check:

```text
GET http://localhost:3000/health
```

## Frontend Setup

Open a second terminal:

```powershell
cd frontend
npm install
```

If the backend runs on `http://localhost:3000`, no frontend API override is needed.

If needed, set the backend API URL:

```powershell
$env:VITE_API_BASE_URL="http://localhost:3000"
```

Start the frontend:

```powershell
npm.cmd run dev
```

Frontend default URL:

```text
http://localhost:5173
```

## Seeded Login Users

The backend seeds default users automatically when it starts.

Use one of these accounts:

- `dina@ivoverflow.dev` / `Dina123!`
- `sam@ivoverflow.dev` / `Sam123!`
- `noa@ivoverflow.dev` / `Noa123!`

## How To Run The Full App

1. prepare a working MongoDB Atlas URI. (Access provided already for any IP Addresses.)
2. Start the backend from the `backend` folder.
3. Start the frontend from the `frontend` folder.
4. Open `http://localhost:5173` in the browser.
5. Login with one of the seeded users.

## Useful Commands

Run backend tests:

```powershell
cd C:\Users\sahar\Desktop\IVtech\backend
npm.cmd test
```

Build the frontend:

```powershell
cd C:\Users\sahar\Desktop\IVtech\frontend
npm.cmd run build
```

## Main Backend Endpoints

- `POST /login`
- `GET /userInfo`
- `GET /getQuestions`
- `POST /createQuestion`
- `GET /getQuestionAnswer`
- `POST /answer`
- `POST /vote`
- `GET /getVotes`

## Notes

- All protected backend routes require JWT.
- Questions use the field name `tags`, which represents the categories.
- Answer ranking is based on vote score.
- Tag search supports one or more tags.

## Quick Start Example

Terminal 1:

```powershell
cd backend
npm.cmd start
```

Terminal 2:

```powershell
cd frontend
npm.cmd run dev
```
