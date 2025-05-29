const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')
const { response } = require('express')

usersRouter.get('/', async (request, response) => {
    const users = await User.find({}).populate('blogs', { url: 1, title: 1, author: 1, id: 1 })
    response.json(users)
})

usersRouter.post('/', async (request, response, next) => {
    const { username, name, password } = request.body
    const usernameToCheck = await User.findOne({ username })

    if (username.length < 3 || password.length < 3) {
        const error = new Error('username and password should be at least 3 characters long')
        error.name = 'ValidationLengthError'
        return next(error)
    }

    if (usernameToCheck) {
        const error = new Error('username is not unique')
        error.name = 'UniqueUsernameError'
        return next(error)
    }


    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    const user = new User({
        username,
        name,
        passwordHash,
    })

    const savedUser = await user.save()

    response.status(201).json(savedUser)
})

module.exports = usersRouter