import express from "express";
import apiRoutes from "./routes.js";
import { rl } from "./input.js";

const app = express();
const PORT = process.env.PORT ?? 8080;

let client = null;
let cliStarted = false;

console.log("Waiting for browser to connect...");

// SSE Endpoint
app.get("/events", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    client = res;

    console.log("Browser connected to SSE");

    if (!cliStarted) {
        cliStarted = true;
        askInput();
    }

    req.on("close", () => {
        console.log("Browser disconnected");
        client = null;
    });
});

// Inject SSE script into every page
app.use((req, res, next) => {
    const originalSend = res.send;

    res.send = function (body) {
        const page = `
            <div>${body}</div>
            <script>
                const eventSource = new EventSource("/events");
                eventSource.onmessage = function(event) {
                    window.location.href = event.data;
                };
            </script>
        `;
        return originalSend.call(this, page);
    };

    next();
});

app.use("/", apiRoutes);

app.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`);
});

// CLI Loop
function askInput() {
    rl.question("Enter route: ", (answer) => {

        if (!client) {
            console.log("No browser connected.");
        } else {
            const route = answer.startsWith("/") ? answer : "/" + answer;
            console.log("Sending:", route);
            client.write(`data: ${route}\n\n`);
        }

        askInput(); // keep looping
    });
}