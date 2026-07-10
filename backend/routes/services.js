const express = require('express');
const router = express.Router();
const Job = require('../models/Job');


router.get('/', async (req, res) => {
    try {
        const services = await Job.find();
        res.json(services);
    } catch(err) {
        res.status(500).json( {message: err.message });
    }
});

router.get('/:id', async (req, res) => {

    try {
        const job = await Job.findById(req.params.id);
        if(!job) {
            return res.status(404).json({ message: 'Job not found'});
        }
        res.json(job);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
    
});

module.exports = router;