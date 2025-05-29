const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => {
    const sumOfLikes = blogs.reduce((acc, curr) => {
        return acc + curr.likes
    }, 0)
    return sumOfLikes
}

const favoriteBlog = (blogs) => {
    const mostLikedBlog = blogs.reduce((max, curr) => {
        return curr.likes > max.likes ? curr : max
    })
    return mostLikedBlog
}

const mostBlogs = (blogs) => {
    const blogAuthors = blogs.map(blog => blog.author)

    const numberOfBlogsPerAuthor = blogAuthors.reduce((acc, author) => {

        acc[author] = (acc[author] || 0) + 1
        return acc
    }, {})

    const authorsAndNumberOfBlogs = Object.entries(numberOfBlogsPerAuthor).map(([author, blogs]) => ({
        author, blogs

    }))

    const result = authorsAndNumberOfBlogs.reduce((acc, author) => {

        return acc.blogs > author.blogs ? acc : author

    }, authorsAndNumberOfBlogs[0])

    return result
}


const mostLikes = (blogs) => {
    // Accumulate total likes per author
    const likesPerAuthor = blogs.reduce((acc, blog) => {
        // console.log(acc)
        acc[blog.author] = (acc[blog.author] || 0) + blog.likes
        return acc
    }, {})

    // Find the author with the most likes
    const result = Object.entries(likesPerAuthor).reduce((max, [author, likes]) => {
        return likes > max.likes ? { author, likes } : max
    }, { author: null, likes: 0 })


    return result
}



module.exports = {
    dummy,
    totalLikes,
    favoriteBlog,
    mostBlogs,
    mostLikes
}
