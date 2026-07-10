const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

router.get('/:id', async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id).populate('job');
        if(!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.json(booking);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})


router.post('/', async (req, res) => {

    try {
      const booking = new Booking(req.body);
      await booking.save();
      res.status(201).json(booking);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
    
});


module.exports = router;