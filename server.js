const express = require('express');
const path = require('path');
const app = express();

// Serve static files from current folder
app.use(express.static(__dirname));

// Default route (serves index.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html')); 
});

const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
