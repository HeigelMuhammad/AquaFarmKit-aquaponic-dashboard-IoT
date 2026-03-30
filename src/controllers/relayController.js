const RelayModel = require('../models/relayModel');

const RelayController = {

    async getStatus(req, res) {
        try {
            const data = await RelayModel.getStatus();

            res.json({
                status: data.status
            });

        } catch (error) {
            res.status(500).json({ message: 'Server error' });
        }
    },

    async turnOn(req, res) {
        try {
            await RelayModel.setStatus('ON');

            res.json({
                message: 'Relay ON'
            });

        } catch (error) {
            res.status(500).json({ message: 'Server error' });
        }
    },

    async turnOff(req, res) {
        try {
            await RelayModel.setStatus('OFF');

            res.json({
                message: 'Relay OFF'
            });

        } catch (error) {
            res.status(500).json({ message: 'Server error' });
        }
    }

};

module.exports = RelayController;
