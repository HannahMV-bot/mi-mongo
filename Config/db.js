const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // CAMBIA MONGO_URI POR MONGODB_URI
    await mongoose.connect(process.env.MONGODB_URI); 
    console.log("✅ MongoDB conectado");
  } catch (error) {
    console.error("❌ Error conectando MongoDB:", error);
    process.exit(1);
  }
};

module.exports = connectDB;