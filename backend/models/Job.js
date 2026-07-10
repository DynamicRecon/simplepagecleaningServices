const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    img_url: {
        type:String,
        required:true,
    },
    price: {
        type: Number,
    },
}, { timestamps: true });


module.exports = mongoose.model('Job', jobSchema);