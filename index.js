
require('dotenv').config()
const express =  require('express')
const cors = require('cors')
const router = require('./routes')

require('./dbConfig')
const server = new express()

server.use(cors())

server.use(express.json())

server.use('/uploads',express.static('./uploads'))

server.use(router)

const Port = 3000

server.listen(Port,()=>{
    console.log("server is successfully running in ",Port)
})

// node --watch index.js   