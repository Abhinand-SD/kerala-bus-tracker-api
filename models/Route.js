const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
    routeName: { type: String, required: true },
    stops: [{
        name: String,
        lat: Number,
        lng: Number
    }]
}, { timestamps: true });

module.exports = mongoose.model('Route', routeSchema);
