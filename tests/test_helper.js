const Blog = require('../models/blog')
const User = require('../models/user')

const initialBlogs = [
    {
        title: 'first blog ever',
        author: "bloggy bloggerson",
        url: 'www.blog.com'
    },
    {
        title: "the latest bloggo",
        author: "bloggy bloggerson",
        url: "www.blog.com"
    },
    {
        title: "the last bloggo evva!",
        author: "bloggy bloggerson",
        url: "www.blog.com"
    }
]

const initialUsers = [
    {
        username: 'testy123',
        name: 'john hammer',
        passwordHash: "$2b$10$lBqy4MzMDM9kWh9GOgToEuJJ.sIqvgGA1waLId/qztR0ytCx98Tb."

    },
    {
        username: 'testei888',
        name: 'jam hanner',
        passwordHash: "$2b$10$JjXnJD.oSIlgD.HctLEL0.sCb/IPTluSXEZ2WLzEqvmWG5UuvwDju"

    }
]



const nonExistingId = async () => {
    const blog = new Blog({ title: 'willremovethissoon', author: 'bloggy', url: 'exampleURL.com' })
    await blog.save()
    await blog.deleteOne()

    return blog._id.toString()
}

const blogsInDb = async () => {
    const blogs = await Blog.find({})
    return blogs.map(blog => blog.toJSON())
}

const usersInDb = async () => {
    const users = await User.find({})
    return users.map(user => user.toJSON())
}

module.exports = {
    initialBlogs, initialUsers, nonExistingId, blogsInDb, usersInDb
}