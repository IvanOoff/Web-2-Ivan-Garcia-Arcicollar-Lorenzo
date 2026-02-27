/*
  - Programacion Web II
  - Ejercicio T5: BlockBuster API
  - Ivan Garcia-Arcicollar Lorenzo
  - INSV / 3C
  - 27/02/2026
*/

import { Router } from 'express';
import * as moviesController from '../controllers/movie.controller.js';
import upload from '../middleware/upload.middleware.js';

const router = Router();

// Listar películas
router.get('/', moviesController.getAllMovies);

// Obtener película por ID
router.get('/:id', moviesController.getMovieById);

// Crear nueva película
router.post('/', moviesController.createMovie);

// Actualizar película
router.put('/:id', moviesController.updateMovie);

// Eliminar película
router.delete('/:id', moviesController.deleteMovie);

// Alquilar película
router.patch('/:id/rent', moviesController.rentMovie);

// Devolver película
router.patch('/:id/return', moviesController.returnMovie);

// Obtener imagen de carátula
router.get('/:id/cover', moviesController.getMovieCover);

// Top 5 más alquiladas
router.get('/stats/top', moviesController.getTopMovies);

// Upload.
router.patch('/:id/cover', upload.single('cover'), moviesController.uploadCover);

// BONUS -> Películas disponibles
router.get('/available', moviesController.getAvailableMovies);

// BONUS-> Valorar película
router.patch('/:id/rate', moviesController.rateMovie);

export default router;