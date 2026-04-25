import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { config } from './config.js';

// Check if we are running locally
const { DB_URL, AWS_REGION } = config;
// 1. Initialize the base client
const client = new DynamoDBClient({
    endpoint: DB_URL, // e.g., "http://localhost:8000" for DynamoDB Local
    region: AWS_REGION, // Use your AWS region
});

// 2. Wrap it in the DocumentClient to handle the raw data types (S, N, etc.)
const docClient = DynamoDBDocumentClient.from(client);

// 3. Export the client to be used in your Express routes
export { docClient };
