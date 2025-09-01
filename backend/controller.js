const crypto = require('crypto');
const urlStore = new Map(); 

function generateShortCode() {
    return crypto.randomBytes(4).toString('hex');
}

function getExpiration(expiration) {
    const now = Date.now();
    return expiration
        ? now + parseInt(expiration) * 1000
        : now + 30 * 60 * 1000;
}

function getCoarseLocation(ip) {
    return { ip };
}

const posturl = async (req, res) => {
    try {
        const { url, validity, shortcode } = req.body;
        if (!url) return res.status(400).json({ error: 'URL is required' });

        let shortCode = shortcode || generateShortCode();
        if (urlStore.has(shortCode)) {
            return res.status(409).json({ error: 'Short code already exists' });
        }

        const expiresAt = Date.now() + ((validity ? parseInt(validity) : 30) * 60 * 1000);
        const createdAt = Date.now();

        urlStore.set(shortCode, {
            url,
            expiresAt,
            createdAt,
            clicks: []
        });

        res.json({
            shortUrl: `${req.protocol}://${req.get('host')}/${shortCode}`,
            expiresAt
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

const geturl = async (req, res) => {
    try {
        const { shortCode } = req.params;
        const entry = urlStore.get(shortCode);

        if (!entry) return res.status(404).json({ error: 'Not found' });

        res.json({
            shortUrl: `${req.protocol}://${req.get('host')}/${shortCode}`,
            shortCode,
            originalUrl: entry.url,
            createdAt: entry.createdAt,
            expiresAt: entry.expiresAt,
            totalClicks: entry.clicks.length,
            clickDetails: entry.clicks
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = { posturl, geturl };
