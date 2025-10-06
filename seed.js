const mongoose = require("mongoose");
const Customer = require("./models/customer.model.js");
require("dotenv").config();



const sampleData = [
  // John Doe
  {
    customerName: "John Doe",
    amount: 450.0,
    purchaseDate: new Date("2025-09-01T12:30:00Z"),
  },
  {
    customerName: "John Doe",
    amount: 300.0,
    purchaseDate: new Date("2025-09-05T15:45:00Z"),
  },
  {
    customerName: "John Doe",
    amount: 200.0,
    purchaseDate: new Date("2025-09-10T11:00:00Z"),
  },
  {
    customerName: "John Doe",
    amount: 600.0,
    purchaseDate: new Date("2025-09-15T20:00:00Z"),
  },
  {
    customerName: "John Doe",
    amount: 250.0,
    purchaseDate: new Date("2025-09-20T14:30:00Z"),
  },
  {
    customerName: "John Doe",
    amount: 700.0,
    purchaseDate: new Date("2025-09-25T13:00:00Z"),
  },

  // Priya Sharma
  {
    customerName: "Priya Sharma",
    amount: 520.0,
    purchaseDate: new Date("2025-09-02T11:15:00Z"),
  },
  {
    customerName: "Priya Sharma",
    amount: 430.0,
    purchaseDate: new Date("2025-09-06T10:10:00Z"),
  },
  {
    customerName: "Priya Sharma",
    amount: 620.0,
    purchaseDate: new Date("2025-09-12T18:25:00Z"),
  },
  {
    customerName: "Priya Sharma",
    amount: 400.0,
    purchaseDate: new Date("2025-09-16T19:50:00Z"),
  },
  {
    customerName: "Priya Sharma",
    amount: 780.0,
    purchaseDate: new Date("2025-09-21T17:05:00Z"),
  },
  {
    customerName: "Priya Sharma",
    amount: 530.0,
    purchaseDate: new Date("2025-09-26T15:40:00Z"),
  },

  // Raj Mehta
  {
    customerName: "Raj Mehta",
    amount: 200.0,
    purchaseDate: new Date("2025-09-05T14:00:00Z"),
  },
  {
    customerName: "Raj Mehta",
    amount: 180.0,
    purchaseDate: new Date("2025-09-09T12:15:00Z"),
  },
  {
    customerName: "Raj Mehta",
    amount: 350.0,
    purchaseDate: new Date("2025-09-13T18:00:00Z"),
  },
  {
    customerName: "Raj Mehta",
    amount: 400.0,
    purchaseDate: new Date("2025-09-17T19:30:00Z"),
  },
  {
    customerName: "Raj Mehta",
    amount: 220.0,
    purchaseDate: new Date("2025-09-23T16:45:00Z"),
  },
  {
    customerName: "Raj Mehta",
    amount: 500.0,
    purchaseDate: new Date("2025-09-29T13:20:00Z"),
  },

  // Sneha Kapoor
  {
    customerName: "Sneha Kapoor",
    amount: 300.0,
    purchaseDate: new Date("2025-09-08T10:00:00Z"),
  },
  {
    customerName: "Sneha Kapoor",
    amount: 450.0,
    purchaseDate: new Date("2025-09-15T14:30:00Z"),
  },
  {
    customerName: "Sneha Kapoor",
    amount: 320.0,
    purchaseDate: new Date("2025-09-22T17:00:00Z"),
  },
];


mongoose.connect(process.env.MONGO_DB_URI).then(async () => {
  await Customer.deleteMany({});
  await Customer.insertMany(sampleData);
  console.log("✅ Sample data inserted!");
  mongoose.connection.close();
});
