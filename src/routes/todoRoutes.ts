import { Router } from 'express';

import { createTodo, getTodos } from '#controllers';

export const todoRoutes = Router();

todoRoutes.post('/', createTodo);
todoRoutes.get('/', getTodos);

export default todoRoutes;
