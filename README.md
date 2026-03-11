# CLI based route navigation using Server-Sent Events (SSE) in Node.js with Express.

A lightweight Node.js practical demonstration of **Server-Sent Events (SSE)** used to bridge the gap between a Command Line Interface (CLI) and a web browser. Allows you to trigger browser-side navigation directly from your terminal in real-time.

## Overview

This project demonstrates how a server can maintain a persistent "push" connection with a browser. When a user types a route into the terminal, the server sends a message through the SSE stream, which the browser listens to and uses to redirect itself instantly.

## Features

- **Real-time Navigation**: Change the browser's URL without manual refreshes.
- **SSE Integration**: Implements high-performance Server-Sent Events.
- **Dynamic Script Injection**: Automatically injects navigation logic into served HTML.
- **CLI Interface**: Interactive terminal loop for seamless control.
- **Express-Based**: Built on the robust Express.js framework.

## Project Structure

```text
├── index.js          # Server entry point & SSE logic
├── routes.js         # API Route definitions
├── api.js            # Business logic for endpoints
├── input.js          # CLI input configuration
├── package.json      # Dependencies and metadata
└── README.md         # Documentation
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- `npm` (comes with Node.js)

### Installation

1. Clone or download this repository.
2. Navigate to the project directory:
   ```bash
   cd CLI-Triggered-Browser-Navigator
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Usage

1. **Start the server:**
   ```bash
   node index.js
   ```
2. **Connect the browser:**
   Open your browser and navigate to `http://localhost:8080`.
3. **Trigger Navigation:**
   Return to your terminal. You will see a prompt: `Enter route:`.
   Type a route (e.g., `home`, `about`, or `healthy`) and press Enter.
4. **Watch the Magic:**
   The browser will instantly navigate to the specified page!

## Available Routes

- `/` - The welcome landing page.
- `/home` - Displays "Hello World!".
- `/about` - Provides information about the project.
- `/healthy` - A server health check endpoint.

---

_Developed as a Node.js practical for exploring CLI based trigger event on browser._
