import app from './app.js'
import express from 'express'

const PORT = 3000;
app.use(express.json())

app.listen(PORT, ()=> { console.log(`server listening on port: ${PORT}`) } )

