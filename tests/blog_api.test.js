const { test, after, beforeEach, describe } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const assert = require('node:assert')
const app = require('../app')
const Blog = require('../models/blog')

const helper = require('./test_helper')

const api = supertest(app)
describe('when there are initially some blogs saved', () => {
    beforeEach(async () => {
        await Blog.deleteMany({})
        await Blog.insertMany(helper.initialBlogs)
    })

    test('blogs are returned as json', async () => {
        await api
            .get('/api/blogs')
            .expect(200)
            .expect('Content-Type', /application\/json/)
    })

    test('all blogs are returned', async () => {
        const response = await api.get('/api/blogs')

        assert.strictEqual(response.body.length, helper.initialBlogs.length)
    })
    describe('viewing a specific blog', () => {
        test('unique identifier property of blog is named id', async () => {
            const response = await api.get('/api/blogs')
            assert.strictEqual(Object.keys(response.body[0]).find(key => key === 'id'), 'id')
        })
    })

    describe('adding a blog', () => {
        test('db is checked if it increased by 1, blog is checked for title', async () => {
            const newBlog = {
                title: 'test bloggo',
                author: "bloggy's brother",
                url: 'www.blogzz.com',
                likes: 11,
            }
            await api
                .post('/api/blogs')
                .send(newBlog)
                .expect(201)
                .expect('Content-Type', /application\/json/)

            const blogsAtEnd = await helper.blogsInDb()
            assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

            const titles = blogsAtEnd.map(blog => blog.title)
            assert(titles.includes('test bloggo'))
        })

        test('when no likes are provided, likes are 0 by default', async () => {
            const newBlog = {
                title: 'test 0 likes blog',
                author: "bloggy's bro",
                url: 'www.blogsleepz.com',
            }

            const response = await api
                .post('/api/blogs')
                .send(newBlog)
                .expect(201)
                .expect('Content-Type', /application\/json/)

            assert(response.body.likes === 0)
        })

        test('when added blog is missing title or url properties, response is 400', async () => {
            const newBlog = {
                // title: 'test 0 likes blog',
                author: "bloggy's bro",
                // url: 'www.blogsleepz.com',
                likes: 99,
            }

            const response = await api
                .post('/api/blogs')
                .send(newBlog)
                .expect(400)

            assert(response.status, 400)
        })
    })


    describe('deletion of a blog', () => {
        test('succeeds with status code 204 if id is valid', async () => {

            const blogsAtStart = await helper.blogsInDb()
            const blogToDelete = blogsAtStart[0]

            await api
                .delete(`/api/blogs/${blogToDelete.id}`)
                .expect(204)

            const blogsAtEnd = await helper.blogsInDb()
            const blogTitles = blogsAtEnd.map(blog => blog.title)

            assert(!blogTitles.includes(blogToDelete.title))
        })

    })
})

after(async () => {
    await mongoose.connection.close()
})