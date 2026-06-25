const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
require('dotenv').config()
const app = express()

const server = http.createServer(app)

const io = new Server(server,{
    cors:{
        origin:process.env.FRONTEND_URL
    }
})

let onlineUser = 0

io.on('connection',(socket)=>{

    onlineUser++

    io.emit('onlineUser',onlineUser)

    socket.on('join',(name)=>{

        io.emit('joinMessage',{
            message:`${name} joined the chat`,
            time:new Date().toLocaleTimeString()
        })

    })

    socket.on('typing',(name)=>{
        socket.broadcast.emit('typing',`${name} is typing...`)
    })

    socket.on('stopTyping',()=>{
        socket.broadcast.emit('typing','')
    })

    socket.on('user',(msg)=>{
        io.emit('user',msg)
    })

    socket.on('disconnect',()=>{

        onlineUser--

        io.emit('onlineUser',onlineUser)

        console.log('user disconnected')
    })

})

server.listen(5000,()=>{
    console.log('server running')
})