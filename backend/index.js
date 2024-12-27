const express = require('express')
const cors = require('cors')
require("dotenv").config();

const dbConnect = require('./dbConnect')
const routers = require('./agent/routes');
const agentModelContoller = require('./agent/controllers/agentModel');

const app = express()
app.use(cors({ 'origin': '*' }))
app.use(express.json())
const PORT = 9000

const main = async () => {
    await dbConnect();

    // init
    await agentModelContoller.initConfig()
    app.use("/api", routers);

    app.listen(PORT, () => {
        console.log(`Server is running on ${PORT} port.`)
    })
}
main();