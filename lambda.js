import serverless from 'serverless-http';
import { app } from './index.js';

// Wrap the Express app with serverless-http for AWS Lambda
export const handler = serverless(app);

// Export the app for direct use
export default app;
