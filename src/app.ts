import express from 'express';
import User from "./models/User.ts";
import '#db';
import { todoRoutes } from '#routes';

import userRouter from './routes/users.ts';
import { Utf8Stream } from 'fs';

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use('/users', userRouter);
app.use('/api/todos', todoRoutes);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});


/* app.put('/users/:id', async (req, res) => {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body)
    res
    .status(201);
    .location(`/users/${user.id}`);
    .json(user);
})

app.patch('/users/:id', async (req, res) =>
{
    const updated = await User.findByIdAndUpdate(req.params.id, req.body);
    res.json(updated);
}); */

// standard route handler signature

app.get('/users/:id', (req, res, next) => {
    const { id } = req.params;
    const { sort } = req.query;
    const data = req.body;

    if (!id) return next(new Error('No ID'));

    res.json({ id, sort });
        
});