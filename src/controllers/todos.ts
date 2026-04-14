import type { RequestHandler } from "express";
import {Todo} from "#models";

export const createTodo: RequestHandler = async (req, res) => {

    try {
        const todo = await Todo.create(req.body);
        res.status(201).json(todo);
    } catch (error) {
        res.status(400).json({ error: (error as Error).message });
    }
};
export const getTodos: RequestHandler = async (req, res) => {}