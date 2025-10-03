# Inventory Management System

A modern React-based inventory management system with robust error handling and logging capabilities.

## Features

- Product catalog management
- Inventory tracking
- Order management
- Real-time stock alerts
- Role-based access control
- Comprehensive error handling and logging

## Technology Stack

- React 18 with TypeScript
- Redux Toolkit for state management
- React Query for server state
- Axios for API requests
- Auth0 for authentication
- Sentry for error tracking
- Tailwind CSS for styling

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/inventory-management.git
cd inventory-management
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Fill in your configuration values

```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

## Error Handling and Logging

The application uses a comprehensive error handling and logging system built on top of Sentry. Key features include:

### Error Boundaries

React Error Boundaries catch and handle unhandled errors in the component tree. They:
- Prevent the entire app from crashing
- Display user-friendly error messages
- Log errors to Sentry for monitoring

### API Error Handling

All API requests are wrapped with error handling that:
- Captures request/response data
- Includes timing information
- Handles common error scenarios (401, 403, etc.)
- Provides consistent error formatting

### Logging

The logging system provides:
- Different log levels (info, warn, error)
- Request tracing with unique IDs
- Performance timing
- Environment-aware logging (development vs production)
- Structured metadata for each log entry

### Error Types

Custom error types for different scenarios:
- `APIError`: For HTTP request failures
- `ValidationError`: For form/data validation issues
- `AuthenticationError`: For auth-related issues
- `AuthorizationError`: For permission issues
- `NotFoundError`: For missing resources

## Environment Variables

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Auth0 Configuration
VITE_AUTH0_DOMAIN=your-auth0-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
VITE_AUTH0_AUDIENCE=your-api-identifier
VITE_AUTH0_SCOPE="openid profile email"

# Sentry Configuration
VITE_SENTRY_DSN=your-sentry-dsn
```

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-new-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/my-new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.