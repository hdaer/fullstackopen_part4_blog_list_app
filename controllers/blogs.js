const express = require('express')
const Blog = require('../models/blog.js')
const jwt = require('jsonwebtoken')
const middleware = require('../utils/middleware');

const blogsRouter = express.Router();
blogsRouter.get('/', async (_request, response) => {
    const blogs = await Blog.find({}).populate('user', { username: 1, name: 1, id: 1 })
    response.json(blogs)
})


blogsRouter.get('/:id', async (request, response) => {
    const blog = await Blog.findById(request.params.id)
    if (blog) {
        response.json(blog)
    } else {
        response.status(404).end()
    }
})

// Create
blogsRouter.post('/', middleware.userExtractor, async (request, response) => {
    let blog = request.body
    const user = request.user

    if (request.body.title === undefined || request.body.url === undefined) {
        return response.status(400).end()
    }

    blog = new Blog(
        {
            ...request.body,
            likes: request.body.likes !== undefined ? request.body.likes : 0,
            user: user._id
        }
    )

    const result = await blog.save()

    response.status(201).json(result)
})


// Delete
blogsRouter.delete('/:id', middleware.userExtractor, async (request, response, next) => {
    const blog = await Blog.findById(request.params.id)

    if (!blog) {
        return response.status(400).json({ error: 'blog not found' })
    }

    const decodedToken = jwt.verify(request.token, process.env.SECRET)
    if (!decodedToken.id) {
        return response.status(401).json({ error: 'token invalid' })
    }

    if (blog.user.toString() !== decodedToken.id.toString()) {
        const error = new Error('not authorized to delete this blog')
        error.name = 'NotAuthorizedToDelete'
        return response.status(401).json({ error: 'not authorized to delete this blog' })
    }
    await Blog.findByIdAndDelete(request.params.id)
    response.status(204).end()
})


// Update
blogsRouter.put('/:id', async (request, response, next) => {
    const { title, author, url, likes } = request.body

    const blog = await Blog.findById(request.params.id)

    if (!blog) {
        return response.status(404).end()
    }

    blog.title = title
    blog.author = author
    blog.url = url
    blog.likes = likes

    const updatedBlog = await blog.save()

    return response.json(updatedBlog)
})

module.exports = blogsRouter