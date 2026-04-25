const Flight = require("../models/flight");
const Hotel = require("../models/hotel");
const Car = require("../models/car");
const Booking = require("../models/booking");

// Flights
async function getAllFlights(req, res) {
    try {
        const flights = await Flight.find({});
        return res.status(200).json(flights);
    } catch (error) {
        return res.status(500).json({ msg: "Error fetching flights", error: error.message });
    }
}

// Hotels
async function getAllHotels(req, res) {
    try {
        const hotels = await Hotel.find({});
        return res.status(200).json(hotels);
    } catch (error) {
        return res.status(500).json({ msg: "Error fetching hotels", error: error.message });
    }
}

// Cars
async function getAllCars(req, res) {
    try {
        const cars = await Car.find({});
        return res.status(200).json(cars);
    } catch (error) {
        return res.status(500).json({ msg: "Error fetching cars", error: error.message });
    }
}

// Bookings
async function createBooking(req, res) {
    try {
        const { bookingType, itemId, startDate, endDate, totalPrice } = req.body;
        const userId = req.user._id;

        const bookingData = {
            userId,
            bookingType,
            startDate,
            endDate,
            totalPrice
        };

        if (bookingType === 'Flight') bookingData.flightId = itemId;
        else if (bookingType === 'Hotel') bookingData.hotelId = itemId;
        else if (bookingType === 'Car') bookingData.carId = itemId;

        const newBooking = await Booking.create(bookingData);
        return res.status(201).json({ msg: "Booking successful", booking: newBooking });
    } catch (error) {
        return res.status(500).json({ msg: "Booking failed", error: error.message });
    }
}

async function getUserBookings(req, res) {
    try {
        const userId = req.user._id;
        const bookings = await Booking.find({ userId })
            .populate('flightId')
            .populate('hotelId')
            .populate('carId')
            .sort({ createdAt: -1 });
        return res.status(200).json(bookings);
    } catch (error) {
        return res.status(500).json({ msg: "Error fetching bookings", error: error.message });
    }
}

module.exports = {
    getAllFlights,
    getAllHotels,
    getAllCars,
    createBooking,
    getUserBookings
};
