# Entrega Backend 3 - Mocks Mejorada

## 📌 Descripción
Este proyecto implementa un router de mocks que genera usuarios y mascotas ficticias, así como endpoints para insertar y consultar datos en MongoDB.

## 🚀 Endpoints

### Mocks
- **GET /api/mocks/mockingusers** → Genera 50 usuarios falsos (no guarda en base).
- **GET /api/mocks/mockingpets** → Genera 50 mascotas falsas (no guarda en base).
- **POST /api/mocks/generateData** → Inserta en base X usuarios y X mascotas.
  - Body:
    ```json
    {
      "users": 10,
      "pets": 5
    }
    ```

### Consulta de datos
- **GET /api/users** → Lista todos los usuarios guardados.
- **GET /api/pets** → Lista todas las mascotas guardadas.

## ⚙️ Instalación y uso
1. Clonar el repositorio o descargar el ZIP.
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Configurar el archivo `.env` basado en `.env.example`.
4. Iniciar el servidor:
   ```bash
   npm start
   ```

## 🛠 Tecnologías usadas
- Node.js
- Express
- MongoDB + Mongoose
- Faker.js
- Bcrypt