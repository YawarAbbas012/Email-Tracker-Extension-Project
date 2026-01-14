const express = require('express');
const useragent = require('useragent');
const geoip = require('geoip-lite');
const app = express();
const port = 3000;

// This is the route the email client hits when opening the email
app.get('/track', (req, res) => {
    const emailId = req.query.id;

    // --- Feature 6: Device & Platform Tracking ---
    const agent = useragent.parse(req.headers['user-agent']);
    const device = agent.device.toString();
    const os = agent.os.toString();
    const browser = agent.toAgent();

    // --- Feature 5: Location Tracking ---
    // Get IP address (Note: In localhost, IP is ::1, deploy to cloud for real IPs)
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const geo = geoip.lookup(ip);
    const location = geo ? `${geo.city}, ${geo.country}` : "Unknown Location";

    // --- Feature 2 & 7: Notifications & History ---
    console.log(`[OPEN DETECTED]`);
    console.log(`Email ID: ${emailId}`);
    console.log(`Time: ${new Date().toISOString()}`);
    console.log(`Location: ${location}`);
    console.log(`Device: ${device} running ${os} on ${browser}`);
    console.log('------------------------------------------------');

    // Return a 1x1 transparent GIF so the user sees nothing
    const img = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
    res.writeHead(200, {
        'Content-Type': 'image/gif',
        'Content-Length': img.length
    });
    res.end(img);
});

app.listen(port, () => {
    console.log(`Tracking server running on port ${port}`);
});