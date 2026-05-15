# Aureva Funds — Backend

Backend API service for the Aureva Funds mutual fund analytics platform. The backend handles mutual fund data fetching, NAV history processing, watchlist management, caching, and API integrations.

---

## Features

- Mutual fund search APIs
- NAV history processing
- Watchlist CRUD operations
- MongoDB integration
- API caching
- External MFAPI integration
- Structured backend architecture
- Error handling middleware
- Environment-based configuration
- Production-ready CORS setup

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- Node Cache
- Morgan
- CORS

---

## Folder Structure

```bash
src/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
├── app.js
└── server.js
```

---

## Environment Variables

Create a `.env` file in the backend root:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

CLIENT_URL=http://localhost:5173

NODE_ENV=development
```

---

## Installation & Setup

### 1. Clone Repository

```bash
git clone <your-backend-repo-url>
```

### 2. Navigate To Project

```bash
cd aureva-funds-backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

---

## API Endpoints

### Fund Routes

#### Search Funds

```http
GET /api/funds/search?q=hdfc
```

#### Get Fund NAV Details

```http
GET /api/funds/:schemeCode
```

---

### Watchlist Routes

#### Get Watchlist

```http
GET /api/watchlist
```

#### Add To Watchlist

```http
POST /api/watchlist
```

#### Remove From Watchlist

```http
DELETE /api/watchlist/:schemeCode
```

---

## Deployment

Backend can be deployed on:

- Render
- Railway

---

## Frontend Repository

Frontend Repository:
`Add frontend GitHub repo link here`

---

## Live API URL

Backend Deployment URL:
`Add backend deployment URL here`

---

## Future Improvements

- JWT authentication
- User-specific watchlists
- Redis caching
- Portfolio insights
- Rate limiting
- API documentation using Swagger

---

## License

This project is developed for educational and internship assignment purposes.
