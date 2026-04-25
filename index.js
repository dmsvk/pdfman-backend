import express from 'express';
import cors from 'cors';
import { GetCommand } from '@aws-sdk/lib-dynamodb';
import { config } from './config.js';
import { docClient } from './database.js';

// Create Express app
export const app = express();

// Destructure configuration values
const { PORT, ENVIRONMENT, VERSION, BACKEND_REVISION, TF_REVISION, DB_URL } = config;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Router
const apiRouter = express.Router();

// About route
apiRouter.get('/about', async (req, res) => {
    try {
        const databaseMessage = await docClient.send(
            new GetCommand({
                TableName: 'test',
                Key: { id: 'message-0000' },
            })
        );
        res.status(200).json({
            version: VERSION,
            backendRevision: BACKEND_REVISION,
            terraformRevision: TF_REVISION,
            timestamp: new Date().toISOString(),
            environment: ENVIRONMENT,
            databaseMessage: databaseMessage.Item ? databaseMessage.Item.message : 'No message found in database',
        });
    } catch (error) {
        console.error('Error in /about route:', error);
        res.status(200).json({
            version: VERSION,
            backendRevision: BACKEND_REVISION,
            terraformRevision: TF_REVISION,
            timestamp: new Date().toISOString(),
            environment: ENVIRONMENT,
            databaseMessage: 'Error fetching message from database',
        });
    }
});

// Mount API router with /api prefix
app.use('/api', apiRouter);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'Route not found',
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        status: 'error',
        message: 'Internal Server Error',
    });
});

// Start server only in development environment (not in Lambda)
console.log(`Starting server in ${ENVIRONMENT} environment...`);
if (ENVIRONMENT === 'local') {
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
        console.log(`📦 Version: ${VERSION} | Revision: ${BACKEND_REVISION}`);
        console.log(`🌍 Environment: ${ENVIRONMENT}`);
    });
}
