// src/routes/index.js
import { Router } from 'express';
import moviesRouter from './movie.routes.js';

const router = Router();

// Monta las rutas de películas bajo /movies
router.use('/movies', moviesRouter);

export default router;
