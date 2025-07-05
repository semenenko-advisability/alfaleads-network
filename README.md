# Alfaleads Network

## Project Structure

```
alfaleads-network/
│
├── client/   # Frontend (Next.js, React, TypeScript)
│   ├── src/
│   ├── public/
│   ├── ...
│   └── package.json
│
├── server/   # Backend (the backend part will be here)
│   └── ...
│
└── README.md
```

## Running the Client (Frontend)

Go to the `client` folder and install dependencies:

```bash
cd client
npm install
```

To start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

- `npm run build` — build the production version
- `npm start` — run the production build
- `npm run lint` — run the linter

## Running the Server (Backend)

```bash
cd server
npm install
```

To start the development server:

```bash
npm run dev
```

Open [http://localhost:1337/admin](http://localhost:1337/admin) in your browser.

Enter email and password to log in
---