const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
    model: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true // e.g., Sedan, SUV, Luxury
    },
    location: {
        type: String,
        required: true
    },
    pricePerDay: {
        type: Number,
        required: true
    },
    transmission: {
        type: String,
        enum: ['Manual', 'Automatic'],
        default: 'Manual'
    },
    fuelType: {
        type: String,
        enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
        default: 'Petrol'
    },
    seats: {
        type: Number,
        required: true
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    image: {
        type: String,
        default: null
    }
}, { timestamps: true });

const Car = mongoose.model('Car', carSchema);
module.exports = Car;
