// Only include audience if it's set in the environment variables
const authParams: any = {
  redirect_uri: window.location.origin,
  scope: 'openid profile email',
};

// Only add audience if it's set in the environment
if (import.meta.env.VITE_AUTH0_AUDIENCE) {
  authParams.audience = import.meta.env.VITE_AUTH0_AUDIENCE;
}

export const authConfig = {
  domain: import.meta.env.VITE_AUTH0_DOMAIN,
  clientId: import.meta.env.VITE_AUTH0_CLIENT_ID,
  authorizationParams: authParams,
  useRefreshTokens: true,
  cacheLocation: 'localstorage',
  useRefreshTokensFallback: false,
  // Enable debug mode for development
  // Remove this in production
  enableDebugLogs: true,
};