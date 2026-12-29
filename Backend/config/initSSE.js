import env from 'dotenv';
import jwt from 'jsonwebtoken';

env.config();
const clients = new Map();

export const initSse = (req, res) => {
    const accessToken = req.query.accessToken;

    if (!accessToken) {
        return res.status(401).json({ status: 401, message: 'Unauthorized' });
    }

    let payload;
    try {
        payload = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    } catch {
        return res.status(401).json({ status: 401, message: 'Unauthorized' });
    }

    const userId = String(payload.id);

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader("Access-Control-Allow-Origin", process.env.FRONT_END_URL);

    // Ensure headers are flushed immediately
    if (res.flushHeaders) {
        res.flushHeaders();
    }

    clients.set(userId, res);
    console.log("client connected");

    req.on('close', () => {
        console.log('client disconnected');
        clients.delete(userId);
        res.end();
    });

}

export function getSseClients() {
    return clients;
}
