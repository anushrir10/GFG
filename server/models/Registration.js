const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    event_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    phone_number: { type: String },
    year_of_study: { type: String, required: true },
    registration_id: { type: String, required: true, unique: true },
    qr_code_data: { type: String, required: true },
    created_at: { type: Date, default: Date.now }
}, { timestamps: false });

registrationSchema.index({ user_id: 1, event_id: 1 }, { unique: true });

module.exports = mongoose.model('Registration', registrationSchema);
