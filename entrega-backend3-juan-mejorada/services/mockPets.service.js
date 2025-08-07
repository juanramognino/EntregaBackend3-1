import { faker } from '@faker-js/faker';

export const createMockPets = async (amount) => {
    const pets = [];

    for (let i = 0; i < amount; i++) {
        pets.push({
            name: faker.animal.dog(),
            type: 'dog',
            age: Math.floor(Math.random() * 15) + 1
        });
    }

    return pets;
};