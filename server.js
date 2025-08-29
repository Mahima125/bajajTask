const app = require('./api/bfhl');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📋 Ready to accept POST requests at /bfhl`);
});