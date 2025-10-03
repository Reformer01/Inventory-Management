# Quantify - Intelligent Inventory Management System

A modern, AI-powered inventory management solution that helps you track, analyze, and optimize your inventory with precision and ease.

## Features

- **Multi-tenant Architecture**: Each user gets their own isolated data
- **Clean Slate**: New users start with empty inventory (no demo data)
- **Real-time Updates**: Instant synchronization across all devices
- **Secure Authentication**: Powered by Auth0 for robust security
- **Scalable Backend**: Node.js + Express + MongoDB architecture
- **Modern Frontend**: React + TypeScript + Tailwind CSS

## Project Structure

```
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Authentication middleware
│   │   ├── config/         # Configuration files
│   │   └── utils/          # Utility functions
│   └── package.json
├── src/                    # React frontend
│   ├── components/         # React components
│   ├── services/          # API services
│   ├── data/              # Data templates
│   └── types/             # TypeScript definitions
└── README.md
```

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Auth0 Account** (for authentication)

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=3000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/quantify

# JWT Configuration
JWT_SECRET=your_jwt_secret_here_change_this_in_production

# Auth0 Configuration
AUTH0_DOMAIN=your-domain.auth0.com
AUTH0_AUDIENCE=https://api.quantify.app

# Environment
NODE_ENV=development
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Linux/Mac
sudo systemctl start mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env file with your Atlas connection string
```

### 4. Start the Backend Server

```bash
cd backend
npm run dev
```

The server will start on `http://localhost:3000`

## Frontend Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Update your `.env` file in the root directory:

```env
# Auth0 Configuration
VITE_AUTH0_DOMAIN=your-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
VITE_AUTH0_SCOPE=openid profile email

# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Environment
NODE_ENV=development
```

### 3. Auth0 Configuration

1. Go to your [Auth0 Dashboard](https://manage.auth0.com/)
2. Navigate to **Applications** > **Your Application** > **Settings**
3. Configure the following:

**Application URIs:**
- **Allowed Callback URLs**:
  ```
  http://localhost:5173
  http://localhost:5173/callback
  http://localhost:3000
  http://localhost:3000/callback
  ```
- **Allowed Web Origins**: `http://localhost:5173`
- **Allowed Logout URLs**: `http://localhost:5173`

### 4. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

### Authentication
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/validate` - Validate JWT token

### User Data
- `GET /api/users/:userId/exists` - Check if user data exists
- `GET /api/users/:userId/data` - Get all user data
- `PUT /api/users/:userId/data` - Update all user data
- `POST /api/users/:userId/initialize` - Initialize new user with empty data

## Usage

1. **Sign Up/Login**: Use the Auth0 authentication flow
2. **Clean Slate**: New users start with empty inventory
3. **Add Products**: Create your first products in the Products tab
4. **Track Inventory**: Monitor stock levels in the Inventory tab
5. **Manage Orders**: Handle purchase and sales orders
6. **Generate Reports**: View insights and analytics

## Development

### Backend Development

```bash
cd backend
npm run dev  # Start development server with hot reload
npm run build # Build for production
npm start     # Start production server
```

### Frontend Development

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
```

## Deployment

### Backend Deployment

1. Set up production environment variables
2. Build the application: `npm run build`
3. Deploy to your hosting platform (Heroku, DigitalOcean, etc.)

### Frontend Deployment

1. Build for production: `npm run build`
2. Deploy the `dist` folder to your hosting platform
3. Update API URLs in production `.env` file

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please contact the development team or create an issue in the repository.

---

**Happy Inventory Management! 🚀**
