import express from 'express';
import cors from 'cors';
import { apiRouter } from './api/routes';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api', apiRouter);

// Basic health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`SystemMapper Backend running on http://localhost:${PORT}`);
});
