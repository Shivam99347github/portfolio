# Shivam Kumar - Portfolio

React + Vite (client), Node + Express (server), MongoDB (contact messages).

## Run on your computer
You need Node.js 20.19 or newer, and either MongoDB installed locally or a free MongoDB Atlas cluster.

1. `npm run install-all`
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`
3. `npm run dev`
4. Open http://localhost:5173

## Read your messages
Open MongoDB Compass or Atlas > Browse Collections > `portfolio` database > `messages`.
With Atlas, put `/portfolio` before the `?` in the connection string.

## Put it online (Render + MongoDB Atlas)
1. Push this folder to a GitHub repository (`.env` is ignored).
2. In Atlas, allow your host under Network Access.
3. In Render, create a Web Service from the repository:
   - Build command: `npm run build`
   - Start command: `npm start`
   - Environment variable: `MONGODB_URI`

Netlify alone hosts only the frontend. To keep Netlify, set base directory `client`, build command
`npm run build`, publish directory `client/dist`, and `VITE_API_URL` to your backend address.
Then set `CLIENT_URL` on the backend to your Netlify address (no trailing slash).

## Edit content
- Skills and projects: `client/src/data.js`
- Other sections: `client/src/sections/`
- Resume and photo: `client/public/`
