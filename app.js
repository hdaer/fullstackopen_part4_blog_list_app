const config = require('./utils/config')
const express = require('express')
const app = express()
const middleware = require('./utils/middleware')
const usersRouter = require('./controllers/users')
const blogsRouter = require('./controllers/blogs')
const loginRouter = require('./controllers/login')
const logger = require('./utils/logger')
const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

logger.info('connecting to', config.MONGODB_URI)

mongoose
    .connect(config.MONGODB_URI)
    .then(() => {
        logger.info('connected to MongoDB')
    })
    .catch((error) => {
        logger.error('error connection to MongoDB:', error.message)
    })

// app.use(express.static('dist'))
app.use(express.json())
app.get('/favicon.ico', (req, res) => res.status(204).end())

if (process.env.NODE_ENV !== 'test') {
    app.use(middleware.requestLogger)
    console.log('Request logger ENABLED (NODE_ENV is not "test")') // Optional: for debugging setup
} else {
    console.log('Request logger DISABLED (NODE_ENV is "test")') // Optional: for debugging setup
}

app.use(middleware.tokenExtractor)

app.use('/api/blogs', blogsRouter)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)

app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

module.exports = app