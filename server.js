const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'frontend')));

// Add '0.0.0.0' so other devices on your Wi-Fi can connect
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://192.168.1.208:${PORT}`);
});
