const Bus = require('../models/Bus');

// @desc    Get all active buses
// @route   GET /api/buses
// @access  Public
const getActiveBuses = async (req, res) => {
    try {
        const buses = await Bus.find({ isActive: true });
        res.json(buses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Seed data for demo
// @route   GET /api/seed
// @access  Public
const seedBuses = async (req, res) => {
    try {
        await Bus.deleteMany({});
        const bus = new Bus({
            busNumber: "KL-58-AA-7335",
            busName: "Naira",
            isActive: true,
            lastLocation: { lat: 11.2588, lng: 75.7804 }
        });
        await bus.save();
        res.json({ message: 'Seed successful', bus });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getActiveBuses,
    seedBuses
};
