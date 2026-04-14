import type { RequestHandler } from 'express';
import Post from '../models/Post.ts';

// controller functions
/* 
export const getPosts: RequestHandler = async (req, res) => {
  try {
    const posts = await Post.find({}).populate('author', 'name email'); // why no separation between name and email? because we want to return both fields of the author, but we don't want to return the password field. --- IGNORE ---
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts' });
  }
}; */



export const getPost: RequestHandler = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('author', 'name email');
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching post' });
    }
};

export const getPosts: RequestHandler = async (req, res) => {
    try {
        const posts = await Post.find({}).populate('author', 'name email');
        res.json(posts); 
    } catch (error) {
        res.status(500).json(error);
    }
};

export const createPost: RequestHandler = async (req, res) => {
 try {
    const { author, title, body } = req.body;
    if (!author || !title || !body) {
      return res.status(400).json({ message: 'Bad request' });
    };

    const post = await Post.create({ author, title, body });

    res.status(201).json(post);

 } catch (error) {
   res.status(500).json(error);
 }
};

export const updatePost: RequestHandler = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('author', 'name email');
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  } catch (error) {
    res.status(400).json({ message: 'Error updating post' });
  }
};

export const deletePost: RequestHandler = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting post' });
  }
};
