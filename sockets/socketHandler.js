const Bus = require('../models/Bus');

const socketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log('A user connected:', socket.id);

        socket.on('updateLocation', async (data) => {
            const { busId, lat, lng } = data;
            console.log(`Location update for bus ${busId}: ${lat}, ${lng}`);

            try {
                await Bus.findByIdAndUpdate(busId, {
                    'lastLocation.lat': lat,
                    'lastLocation.lng': lng,
                    'lastLocation.updatedAt': new Date(),
                    isActive: true
                });

                // Broadcast to all clients
                io.emit('locationUpdated', { busId, lat, lng });
            } catch (err) {
                console.error('Error updating location:', err);
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected');
        });
    });
};

module.exports = socketHandler;
