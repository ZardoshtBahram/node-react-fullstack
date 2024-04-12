# Full-stack Node.js + React: Travel Advisories & Real-time Chat

Two full-stack JavaScript apps: a **GraphQL travel-advisory service** backed by MongoDB, and a **real-time chat** built on Socket.IO. Both have React + Material UI front ends.

## 1. Travel Advisories (`travel-advisories/`)
**Stack:** Node.js · Fastify · Mercurius (GraphQL) · MongoDB Atlas · React 18 · Material UI · Vite

## Screenshots

<table>
<tr>
<td align="center" width="25%"><img src="docs/screenshots/alerts-etl.png" alt="Travel advisories: ETL from Government of Canada feed"/><br/><sub>Travel advisories: ETL from Government of Canada feed</sub></td>
<td align="center" width="25%"><img src="docs/screenshots/add-advisory.png" alt="Add a traveller advisory (GraphQL mutation)"/><br/><sub>Add a traveller advisory (GraphQL mutation)</sub></td>
<td align="center" width="25%"><img src="docs/screenshots/list-traveler.png" alt="List advisories by traveller"/><br/><sub>List advisories by traveller</sub></td>
<td align="center" width="25%"><img src="docs/screenshots/list-region.png" alt="List alerts by region"/><br/><sub>List alerts by region</sub></td>
</tr>
<tr>
<td align="center" width="25%"><img src="docs/screenshots/chat-join.png" alt="Chat: join or create a room"/><br/><sub>Chat: join or create a room</sub></td>
<td align="center" width="25%"><img src="docs/screenshots/chat-alex.png" alt="Live chat, user 1"/><br/><sub>Live chat, user 1</sub></td>
<td align="center" width="25%"><img src="docs/screenshots/chat-sam.png" alt="Live chat, user 2 (same room)"/><br/><sub>Live chat, user 2 (same room)</sub></td>
<td align="center" width="25%"><img src="docs/screenshots/chat-online.png" alt="Who's online dialog"/><br/><sub>Who's online dialog</sub></td>
</tr>
</table>


- **ETL step:** pulls the Government of Canada travel-alert feed and an ISO country list, merges them, and loads the result into MongoDB (`setupalerts.js`)
- **GraphQL API:** queries for all alerts, alerts by region or sub-region, and the region lists; a setup query that reloads the alert data; and a mutation that records a traveller's advisory
- **React client:** routed pages for resetting alerts, adding an advisory (autocomplete country picker), and listing advisories filtered by traveller, region or sub-region, with snackbar feedback

## 2. Real-time Chat (`realtime-chat/`)
**Stack:** Node.js · Express · Socket.IO · React 18 · Material UI

- Users join rooms; the server tracks members per room, blocks duplicate names, and broadcasts join and leave events
- Live "user is typing…" indicators, timestamped message bubbles, and a colour assigned to each user
- A dialog lists who is online in each room

## Running
```bash
# Travel advisories
cd travel-advisories/server && cp .env.example .env   # add your MongoDB connection string
npm install && node setupalerts.js && npm start       # GraphQL at http://localhost:5000/graphql
cd ../client && npm install && npm run dev

# Chat
cd realtime-chat/server && cp .env.example .env && npm install && npm start
cd ../client && npm install && npm run dev
```
