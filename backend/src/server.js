const { app } = require(".");
const connectToDB = require("./config/db");

const PORT = process.env.PORT || 5454;

// Central error handlers to surface startup/runtime problems clearly
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err && err.stack ? err.stack : err);
    process.exit(1);
});

process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Rejection:', reason);
    process.exit(1);
});

(async function startServer() {
    try {
        await connectToDB();
        app.listen(PORT, () => {
            console.log('food ordering server running on port', PORT);
        });
    } catch (err) {
        console.error('Failed to start server:', err && err.stack ? err.stack : err);
        process.exit(1);
    }
})();

