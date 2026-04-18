
  # Scientific Article Platform (Community)

  This is a code bundle for Scientific Article Platform (Community). The original project is available at https://www.figma.com/design/IxUZcfvvnlXBksPnLLk0RY/Scientific-Article-Platform--Community-.

## Environment Setup

### Frontend (.env)
Copy `.env.example` to `.env` and configure:
```bash
VITE_API_BASE_URL=http://localhost:3000
```

### Backend (maqola-back/.env)
Copy `maqola-back/.env.example` to `maqola-back/.env` and configure:
```bash
MONGODB_URI=mongodb://localhost:27017/maqola-db
PORT=3000
CORS_ORIGIN=http://localhost:5175
```

## Running the Application

1. **Install dependencies:**
   ```bash
   npm install
   cd maqola-back && npm install
   ```

2. **Start MongoDB** (ensure MongoDB is running on port 27017)

3. **Start the backend:**
   ```bash
   cd maqola-back
   npm run start:dev
   ```

4. **Start the frontend:**
   ```bash
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:5175
- Backend API: http://localhost:3000
  