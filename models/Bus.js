const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
    busNumber: { type: String, required: true },
    busName: { type: String },
    routeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Route' },
    driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isActive: { type: Boolean, default: false },
    lastLocation: {
        lat: Number,
        lng: Number,
        updatedAt: { type: Date, default: Date.now }
    }
}, { timestamps: true });

module.exports = mongoose.model('Bus', busSchema);
