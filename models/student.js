const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    birthYear: { type: Number, required: true },
    parentName: { type: String, required: true },
    disability: { type: String, required: true, default: "No" },
    disabilityType: { type: String, default: "N/A" }
}, { timestamps: true });

module.exports = mongoose.model('Student', StudentSchema);
