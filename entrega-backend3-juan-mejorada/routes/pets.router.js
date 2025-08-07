import express from 'express';
import Pet from '../models/Pet.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const pets = await Pet.find();
        res.json(pets);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;