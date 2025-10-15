const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const port = 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Serve index.html
  if (pathname === '/' || pathname === '/index.html') {
    serveFile('index.html', 'text/html', res);
  }
  // Serve CSS
  else if (pathname === '/style.css') {
    serveFile('style.css', 'text/css', res);
  }
  // Serve JS
  else if (pathname === '/script.js') {
    serveFile('script.js', 'application/javascript', res);
  }
  // Handle Age Calculation
  else if (pathname === '/calculate') {
    const dob = parsedUrl.query.dob;
    res.writeHead(200, { 'Content-Type': 'text/html' });

    if (!dob) {
      res.end('Please enter a valid date of birth.');
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    // Check if today is birthday
    const isBirthday =
      today.getDate() === birthDate.getDate() &&
      today.getMonth() === birthDate.getMonth();

    // Generate message based on age
    let message = '';
    if (age < 5) {
      message = `Aww... you’re just ${age}! A tiny explorer in a big world 🌍`;
    } else if (age < 13) {
      message = `You're ${age} — enjoying the golden childhood years! Keep smiling 😄`;
    } else if (age < 20) {
      message = `Ah ${age}! The age of dreams, drama, and discovering who you are.`;
    } else if (age < 30) {
      message = `${age} — young, energetic, and probably fueled by coffee ☕`;
    } else if (age < 50) {
      message = `${age}! Balanced between ambition and wisdom. You’re doing great.`;
    } else if (age < 70) {
      message = `${age} — seasoned, sharp, and full of life stories to tell.`;
    } else {
      message = `${age}! Graceful, wise, and probably laughing at all our worries 😌`;
    }

    if (isBirthday) {
      message += `<br><br>🎉 Happy Birthday! Wishing you more smiles and surprises ahead 🎂`;
    }

    res.end(message);
  }
  // 404 page
  else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h3>404 - Page Not Found</h3>');
  }
});

// Helper to serve static files
function serveFile(filename, contentType, res) {
  const filePath = path.join(__dirname, filename);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end(`Error loading ${filename}`);
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    }
  });
}

server.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
