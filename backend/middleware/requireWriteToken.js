// middleware/requireWriteToken.js
// Requires "Authorization: Bearer <API_WRITE_TOKEN>" on write routes. Fails closed if unset.
const crypto = require('crypto');

module.exports = function requireWriteToken(req, res, next) {
    const expected = process.env.API_WRITE_TOKEN;
    if (!expected) {
        return res.status(503).json({ message: 'Writes are disabled: API_WRITE_TOKEN is not configured' });
    }
    const match = /^Bearer (.+)$/.exec(req.headers.authorization || '');
    const hash = (s) => crypto.createHash('sha256').update(s).digest();
    if (!match || !crypto.timingSafeEqual(hash(match[1]), hash(expected))) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    next();
};
