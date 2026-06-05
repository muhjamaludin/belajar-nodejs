# What Is Node?

source: [google play store](https://play.google.com/books/reader?id=SRQHcjljUtwC&pg=GBS.PT1)

Rewrite at: 5 June 2026 on Node 24

## Running the File Server

This project includes a simple Node.js file server that serves files from the current directory.

### Prerequisites

- Node.js v24 or higher

### Running the Server

1. Start the server:

   ```bash
   node NodeFileServer.js
   ```

2. The server will start and display:

   ```bash
   Server running at http://localhost:8080/
   ```

### Accessing Files

- Open your web browser and navigate to `http://localhost:8080/`
- You can access any file in the current directory or subdirectories
- Directory paths will show a clickable listing of files and folders
- Files will be displayed in the browser based on their type (images, text, etc.)

### Features

- Serves static files from the current directory
- Automatically generates directory listings for folders
- Handles common file types (images, text files, HTML, etc.)
- Uses modern Node.js v24 APIs (WHATWG URL, no deprecated functions)
- Runs on port 8080

### Stopping the Server

Press `Ctrl+C` in the terminal to stop the server.
