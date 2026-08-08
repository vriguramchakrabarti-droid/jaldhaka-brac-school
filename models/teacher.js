const mongoose = require('mongoose');

const TeacherSchema = new mongoose.Schema({
    name: { type: String, required: true },         // শিক্ষকের নাম
    email: { type: String, required: true },        // শিক্ষকের জিমেইল
    age: { type: Number, required: true },          // বয়স
    subject: { type: String, required: true },      // বিষয়
    rank: { type: String, required: true },         // সিনিয়র / জুনিয়র / সহকারী শিক্ষকতার ধরন
    contact: { type: String, required: true }       // মোবাইল নম্বর
}, { timestamps: true });

module.exports = mongoose.model('Teacher', TeacherSchema);
