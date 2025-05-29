const { test, after, beforeEach, describe } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const assert = require('node:assert')
const app = require('../app')
const User = require('../models/user')

const helper = require('./test_helper')

const api = supertest(app)

describe('when there are initially some users saved', () => {
    beforeEach(async () => {
        await User.deleteMany({})
        await User.insertMany(helper.initialUsers)
    })

    test('invalid user with username or password shorter than three characters is not added', async () => {
        const newUser = {
            username: 'rr',
            name: 'randolph rudi',
            password: '13434'
        }

        const response = await api
            .post('/api/users')
            .send(newUser)
            .expect(400)

        const usersAtEnd = await helper.usersInDb()
        assert.strictEqual(usersAtEnd.length, helper.initialUsers.length)
    })

    test('when added user has username shorter than 3 characters, response is 400', async () => {
        const newUser = {
            username: 'rr',
            name: 'randolph rudi',
            password: '13434'
        }

        const response = await api
            .post('/api/users')
            .send(newUser)
            .expect(400)

        assert(response.status, 400)
    })

    test('when added user has password shorter than 3 characters, response is 400', async () => {
        const newUser = {
            username: 'randolph',
            name: 'randolph rudi',
            password: '12'
        }

        const response = await api
            .post('/api/users')
            .send(newUser)
            .expect(400)

        assert(response.status, 400)
    })
})

after(async () => {
    await mongoose.connection.close()
})