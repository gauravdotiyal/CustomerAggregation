const express= require('express');
const connectDB = require('./database/db');
require("dotenv").config();
const app= express();
const customerRoutes=require('./routes/customer.routes');


app.use(express.json());


// mongo connection
connectDB();

// routes 
app.use('/api/customers',customerRoutes )


const port = 3000;

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})


