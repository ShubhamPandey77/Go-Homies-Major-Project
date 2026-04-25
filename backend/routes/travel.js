const express = require("express");
const { 
    getAllFlights, 
    getAllHotels, 
    getAllCars, 
    createBooking, 
    getUserBookings 
} = require("../controllers/travel");
const { restrictToLoggedInUserOnly } = require("../middleware/auth");

const router = express.Router();

router.get('/flights', getAllFlights);
router.get('/hotels', getAllHotels);
router.get('/cars', getAllCars);

// Authenticated routes
router.post('/book', restrictToLoggedInUserOnly, createBooking);
router.get('/my-bookings', restrictToLoggedInUserOnly, getUserBookings);

module.exports = router;
