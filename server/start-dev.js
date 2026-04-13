const { MongoMemoryServer } = require('mongodb-memory-server');
require('dotenv').config();
const { app, connectDB } = require('./index');

let mongod;

async function startServer() {
  try {
    // Start in-memory MongoDB
    console.log('🚀 Starting in-memory MongoDB server...');
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    console.log('✅ In-memory MongoDB started');

    // Connect mongoose
    await connectDB(uri);

    // Start Express server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`🌐 API: http://localhost:${PORT}/api/health`);
      console.log('\n🎉 Ready! No external MongoDB needed.\n');
    });
  } catch (error) {
    console.error('❌ Error starting server:', error);
    process.exit(1);
  }
}

process.on('SIGINT', async () => {
  console.log('\n⏹️  Shutting down...');
  if (mongod) await mongod.stop();
  process.exit(0);
});

startServer();
