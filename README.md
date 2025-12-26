# Crypto Tracker
- High level
    * Crypto Tracker is a local dashboard for live crypto market candles and trend signals.
    * It streams Gemini candle data, stores it in MongoDB, and renders charts in the browser.
    * The server exposes SSE endpoints for real-time price updates.
    * Price trend deltas (5m, 15m, 1h, 6h, 1d, 3d) are computed server-side.
    * A local prediction service can be called to evaluate model output.


# Features
- Primary Goal
   * Provide a live multi-market crypto dashboard with charts and trend deltas.

- Users can
   * View real-time prices and deltas for multiple markets.
   * See historical candle charts rendered in the UI.
   * Subscribe to live updates over SSE.

- Administration can
   * Ingest Gemini WebSocket candle feeds per market.
   * Store candle history in MongoDB.
   * Post candle snapshots to a local prediction service.


# Tech
- Server
    * Node.js (Express)
    * EJS templates
    * WebSocket (ws) and SSE
- Client
    * Vanilla JS
    * Chart.js
- DB
    * MongoDB (mongoose)


# Prerequisites
- Node.js (16+ recommended)
- MongoDB instance reachable from the server
- TLS cert/key files for local HTTPS
    * `keys/server.crt`
    * `keys/server.key`
- `.env` with values for
    * `makerFee`, `takerFee`, `buySellOffset`, `cutLoses`, `sellBase`, `tradeRate`, `investRate`
    * `serverPass`


# Run the project
- Clone the repository (if not already cloned)
    * git clone `https://github.com/briggsja8658/Crypto-Tracker.git`
    * cd Crypto-Tracker
- Install dependencies
    * npm install
- Start
    * npm start
- Go to
    * `https://localhost:3789` in your browser.


# Project structure (top-level)
- `app.js` - application entry point
- `controllers/` - routes, SSE streams, and candle processing
- `models/` - MongoDB access, WebSocket feeds, math utilities, worker threads
- `client/` - front-end assets (JS, images, styles)
- `views/` - EJS templates
- `keys/` - TLS cert and key
- `.env` - local configuration (not committed)


# Notes
- Data and logs
    * MongoDB connection details live in `models/db/dbConfig.js`
    * A local prediction service is expected at `http://127.0.0.1:4567`
- Git
    * `.env` should stay local to avoid leaking credentials
