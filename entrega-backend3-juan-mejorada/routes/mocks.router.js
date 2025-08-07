import express from 'express';
import { generateMockUsers, generateMockPets, generateData } from '../controllers/mocks.controller.js';

const router = express.Router();

// Genera 50 usuarios falsos sin guardar en base
router.get('/mockingusers', generateMockUsers);

// Genera 50 mascotas falsas sin guardar en base
router.get('/mockingpets', generateMockPets);

// Inserta en base la cantidad de usuarios y mascotas indicada
router.post('/generateData', generateData);

export default router;