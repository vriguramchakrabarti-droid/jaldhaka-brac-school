const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // স্ট্যান্ডার্ড আইপি প্রোটোকল লিংক যা উইন্ডোজের যেকোনো ওয়াইফাইতে কাজ করবে
        const directURI = "mongodb://bracschool:brac1234@ac-v7s3wlb-shard-00-00.v7s3w.mongodb.net:27017,ac-v7s3wlb-shard-00-01.v7s3w.mongodb.net:27017,ac-v7s3wlb-shard-00-02.v7s3w.mongodb.net:27017/jaldhaka_brac?ssl=true&replicaSet=atlas-13p5c6-shard-0&authSource=admin&retryWrites=true&w=majority";
        
        await mongoose.connect(directURI);
        console.log("Mongoose অনলাইন ডেটাবেজ সফলভাবে কানেক্ট হয়েছে!");
    } catch (err) {
        console.error("ডেটাবেজ কানেকশনে ভুল হয়েছে:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
