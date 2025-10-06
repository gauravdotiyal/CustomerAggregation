const Customer = require("../models/customer.model");

const getTopTenCustomer = async (req, res) => {
  try {
    const output = await Customer.aggregate([
      {
        $group: {
          _id: "$customerName",
          customerName: { $first: "$customerName" },
          totalSpent: { $sum: "$amount" },
          totalVisits: { $sum: 1 },
          avgSpent: { $avg: "$amount" },
          lastVisit: { $max: "$purchaseDate" },
        },
      },
      {
        $match: {
          totalVisits: { $gt: 5 },
        },
      },
      {
        $sort: { totalSpent: -1 },
      },
      {
        $limit: 10,
      },
      {
        $project: {
          _id: 0,
          customerName: 1,
          totalSpent: 1,
          totalVisits: 1,
          avgSpent: { $round: ["$avgSpent", 2] },
          lastVisit: 1,
        },
      },
    ]);
    res.status(200).json({
      success: true,
      count: output.length,
      data: output,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

module.exports = { getTopTenCustomer };
