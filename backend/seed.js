require("dotenv").config();
const mongoose = require("mongoose");
const Flight = require("./models/flight");
const Hotel = require("./models/hotel");
const Car = require("./models/car");
const { connectToMongoDb } = require("./connection");

const flights = [
    {
        airline: "Emirates",
        flightNumber: "EK201",
        departureCity: "Dubai",
        arrivalCity: "New York",
        departureTime: new Date("2024-05-01T10:00:00"),
        arrivalTime: new Date("2024-05-01T22:00:00"),
        price: 800,
        seatsAvailable: 50,
        class: "Economy"
    },
    {
        airline: "Qatar Airways",
        flightNumber: "QR101",
        departureCity: "Doha",
        arrivalCity: "London",
        departureTime: new Date("2024-05-10T08:00:00"),
        arrivalTime: new Date("2024-05-10T14:00:00"),
        price: 600,
        seatsAvailable: 30,
        class: "Business"
    }
];

const hotels = [
    {
        name: "Grand Hyatt",
        location: "Dubai",
        description: "Luxury hotel with amazing views",
        pricePerNight: 200,
        amenities: ["Pool", "Spa", "Gym", "WiFi"],
        rating: 4.5,
        roomsAvailable: 20
    },
    {
        name: "Hilton Garden Inn",
        location: "London",
        description: "Modern hotel in the heart of London",
        pricePerNight: 150,
        amenities: ["WiFi", "Breakfast", "Gym"],
        rating: 4.2,
        roomsAvailable: 15
    }
];

const cars = [
    {
        model: "Tesla Model 3",
        brand: "Tesla",
        type: "Electric",
        location: "New York",
        pricePerDay: 100,
        transmission: "Automatic",
        fuelType: "Electric",
        seats: 5
    },
    {
        model: "BMW 5 Series",
        brand: "BMW",
        type: "Luxury",
        location: "London",
        pricePerDay: 120,
        transmission: "Automatic",
        fuelType: "Petrol",
        seats: 5
    }
];

async function seed() {
    await connectToMongoDb(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await Flight.deleteMany({});
    await Flight.insertMany(flights);
    console.log("Flights seeded");

    await Hotel.deleteMany({});
    await Hotel.insertMany(hotels);
    console.log("Hotels seeded");

    await Car.deleteMany({});
    await Car.insertMany(cars);
    console.log("Cars seeded");

    mongoose.connection.close();
}

seed();
