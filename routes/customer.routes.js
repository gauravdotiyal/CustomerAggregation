const express= require('express');
const { getTopTenCustomer } = require('../controllers/customer.controller');

const router = express.Router();


router.get('/topTenCustomers',getTopTenCustomer );


module.exports= router;

