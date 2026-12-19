
const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    newTitle: {
        type: String,
        required: true
    },

    newContent: {
        type: String,
        required: true
    },

    date: {
        type: String
    },

    likes: {
        type: Number,
        default: 0
    },

    authorEmail: {
        type: String,
        default: ''
    }
});

const Blog = mongoose.model('Blog', blogSchema);

module.exports = Blog;
