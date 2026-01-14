// content.js

// Function to generate a unique ID for the email
function generateUUID() {
    return 'xxxx-xxxx-xxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function injectTrackingPixel() {
    // 1. Create the unique ID for this specific email
    const emailId = generateUUID();

    // 2. Define your server endpoint (See Part 3)
    const trackingUrl = `https://your-server-name.com/track?id=${emailId}`;

    // 3. Create the 1x1 transparent image pixel
    const trackingPixel = `<img src="${trackingUrl}" width="1" height="1" style="display:none;" alt="" />`;

    // 4. Find Gmail's compose body (Note: Gmail selectors change often, this is a generic targeting example)
    // In a real app, you would use the Gmail API or robust DOM selectors
    const messageBody = document.querySelector('div[aria-label="Message Body"]');

    if (messageBody) {
        messageBody.innerHTML += trackingPixel;
        console.log("Tracking pixel injected!", emailId);
        alert("Tracker added! ID: " + emailId);
    } else {
        console.log("Compose window not found.");
    }
}

// Add a listener to trigger injection (e.g., when you click the extension icon or a custom button)
// For prototype purposes, we will run this when the user presses a specific key (e.g., Alt+T)
document.addEventListener('keydown', function (e) {
    if (e.altKey && e.key === 't') {
        injectTrackingPixel();
    }
});