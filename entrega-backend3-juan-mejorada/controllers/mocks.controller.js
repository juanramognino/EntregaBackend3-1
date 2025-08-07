import { createMockUsers } from '../services/mockUsers.service.js';
import { createMockPets } from '../services/mockPets.service.js';
import User from '../models/User.js';
import Pet from '../models/Pet.js';

export const generateMockUsers = async (req, res) => {
    try {
        const users = await createMockUsers(50);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const generateMockPets = async (req, res) => {
    try {
        const pets = await createMockPets(50);
        res.json(pets);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const generateData = async (req, res) => {
    try {
        const { users, pets } = req.body;

        if (!users && !pets) {
            return res.status(400).json({ error: "Debes indicar al menos 'users' o 'pets'" });
        }

        let insertedUsers = [];
        let insertedPets = [];

        if (users && users > 0) {
            const mockUsers = await createMockUsers(users);
            insertedUsers = await User.insertMany(mockUsers);
        }

        if (pets && pets > 0) {
            const mockPets = await createMockPets(pets);
            insertedPets = await Pet.insertMany(mockPets);
        }

        res.json({
            insertedUsers: insertedUsers.length,
            insertedPets: insertedPets.length
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};