import dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

// Load environment variables from .env file
dotenv.config();

// Get current directory path (for ES6 modules)
const __dirname = dirname(fileURLToPath(import.meta.url));

// Read package.json to get version
const packageJson = JSON.parse(readFileSync(`${__dirname}/package.json`, 'utf-8'));

// Export all configuration
export const config = {
    PORT: process.env.APP_PORT || 8080,
    ENVIRONMENT: process.env.ENVIRONMENT || 'local',
    VERSION: packageJson.version,
    BACKEND_REVISION: process.env.APP_BACKEND_REVISION || 'Not Specified',
    TF_REVISION: process.env.APP_TF_REVISION || 'Not Specified',
    DB_URL: process.env.DB_URL || 'http://localhost:8000',
    NODE_ENV: process.env.NODE_ENV || 'local',
    AWS_REGION: process.env.AWS_REGION || 'ap-south-1',
};

export default config;
