const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔍 Testing MongoDB Connection...\n');

// Show what we're connecting to (hide password)
const uri = process.env.MONGODB_URI;
if (uri) {
  const safeUri = uri.replace(/:([^:@]{8})[^:@]*@/, ':****@');
  console.log('📡 Connecting to:', safeUri);
} else {
  console.error('❌ MONGODB_URI not found in .env file');
  console.log('📝 Please check your server/.env file');
  process.exit(1);
}

// Attempt connection
mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
})
  .then(() => {
    console.log('\n✅ MongoDB Connected Successfully!');
    console.log('📊 Connection Details:');
    console.log('   - Database:', mongoose.connection.name);
    console.log('   - Host:', mongoose.connection.host);
    console.log('   - Port:', mongoose.connection.port || 'N/A (Atlas)');
    console.log('\n🎉 Your database is ready to use!');
    
    // Close connection
    mongoose.connection.close();
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ MongoDB Connection Failed!');
    console.error('\n📋 Error Details:');
    console.error(error.message);
    
    console.log('\n💡 Common Issues:');
    console.log('   1. Wrong username or password in MONGODB_URI');
    console.log('   2. IP address not whitelisted in MongoDB Atlas');
    console.log('   3. Network/firewall blocking connection');
    console.log('   4. Invalid connection string format');
    
    console.log('\n📖 See MONGODB_SETUP.md for detailed instructions\n');
    process.exit(1);
  });

// Handle timeout
setTimeout(() => {
  console.error('\n⏱️  Connection timeout!');
  console.log('💡 This usually means:');
  console.log('   - Your IP is not whitelisted in MongoDB Atlas');
  console.log('   - Network/firewall is blocking the connection');
  console.log('\n📖 See MONGODB_SETUP.md for help\n');
  process.exit(1);
}, 10000); // 10 second timeout
