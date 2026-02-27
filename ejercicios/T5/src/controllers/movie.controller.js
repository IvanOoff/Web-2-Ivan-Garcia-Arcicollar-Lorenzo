/*
  - Programacion Web II
  - Ejercicio T5: BlockBuster API
  - Ivan Garcia-Arcicollar Lorenzo
  - INSV / 3C
  - 27/02/2026
*/
import fs from 'fs';
import path from 'path';
import Movie from '../models/movie.model.js';

// 1. Listar películas.
export const getAllMovies = async (req, res) => {
  try {
    const filter = {};
    // Filtro por el genero ->
    if (req.query.genre) {
      filter.genre = req.query.genre;
    }
    // Busqueda por titulo ->
    if (req.query.search) {
      filter.title = { $regex: req.query.search, $options: 'i' };
    }
    // Paginaccion.
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const movies = await Movie.find(filter).skip(skip).limit(limit);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "ERROR -> NO SE PUDO OBTENER LA PELICULA" });
  }
}
  // BONUS ->
  export const getAvailableMovies = async (req, res) => {
    try {
      const movies = await Movie.find({ availableCopies: { $gt: 0 } });
      res.json(movies);
    } catch (err) {
      res.status(500).json({ error: "ERROR -> NO SE PUDO OBTENER LAS DISPONIBLES" });
    }
  };

  // BONUS: Endpoint para valorar película
  export const rateMovie = async (req, res) => {
    try {
      const { rating } = req.body;
      if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: "Rating debe ser entre 1- 5" });
      }
      const movie = await Movie.findByIdAndUpdate(
        req.params.id,
        { rating },
        { new: true, runValidators: true }
      );
      if (!movie) {
        return res.status(404).json({ error: "Película no encontrada.." });
      }
      res.json({ message: "Película valorada :)", movie });
    } catch (err) {
      res.status(500).json({ error: "ERROR -> NO SE PUDO VALORAR" });
    }
  };
// 2. Obtener película por ID
export const getMovieById = async (req, res) => {
  try {
  // Primer obtenemos la pelicula buscando por id.
  const movieToFind = await Movie.findById(req.params.id);

  // Comprobamos que exista la pelicula 
  if (!movieToFind) {
    return handleHttpError(res , "PELICULA NO ENCONTRADA", 404); // DEVOLVEMOS UN 404.
  }
    res.json(movieToFind);
  }
  catch (err) {
    res.status(400).json({ error: "ID NO VÁLIDO" });
  }
};

// 3. Crear nueva película.
export const createMovie = async (req, res) => {
  try{
    // Creamos la pelicula.
    const movieToCreate = new Movie(req.body);

    await movieToCreate.save();
    res.status(201).json(movieToCreate);

  }catch (err){
    res.status(400).json({ error: "ERR"});
  }
};

// 4. Actualizar película.
export const updateMovie = async (req, res) => {
  try{
  
    // Buscamos la pelicula pedida para actualizarla por id y actualizamos directamente con una sola funcion -> "findByIdAndUpdate".
  const movieToUpdate = await Movie.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true });
  if (!movieToUpdate) {
    return res.status(404).json({ error: "PELICULA PARA ACTUALIZAR NO ENCONTRADA" });
  }
}catch(err){
    res.status(400).json({ error: err.message });
}
};

// 5. Eliminar película.
export const deleteMovie = async (req, res) => {
  try{
    const movieToDelete = await Movie.findByIdAndDelete(req.params.id);
  if (!movieToDelete) {
    return handleHttpError(res, "PELICULA PARA ELIMINAR NO ENCONTRADA", 404);
  }
}catch(err){
  res.status(400).json({ error: err.message });
}
};

// 6. Alquilar película.
export const rentMovie = async (req, res) => {
  try{
    const movieToRent = await Movie.findById(req.params.id);
    if(!movieToRent){
      return res.status(400).json({error: "PELICULA NO ENCONTRADA"});
    }

    // Verificamos si hay copias.
    if(movieToRent.availableCopies == 0){
      return res.status(400).json({error: "NO HAY COPIAS DISPONIBLES"});
    }
    
    // Else.
    movieToRent.availableCopies--;
    movieToRent.timesRented++;
      await movieToRent.save();
    
    // Monstramos el mensaje diciendo que se ha realizado correctamente la compra.
      res.json({ message: "PELICULA ALQUILADA CORRECTAMENTE", movie: movieToRent });

  }
  catch(err){
    res.status(400).json({ error: err.message });

  }
};

// 7. Devolver película.
export const returnMovie = async (req, res) => {
  try{
    const movieToReturn =  await Movie.findById(req.params.id);
    
    // Comprobamos que exista la pelicula.
    if(!movieToReturn){
      return res.status(404).json({error: "LA PELICULA QUE QUIERES NO SE PUEDE ENCONTRAR"});
    }

    // Si la pelicula existe -> comprobamos si la tiene.
    if(movieToReturn.availableCopies < movieToReturn.copies){
      movieToReturn.availableCopies++; // se devuelve la pelicula -> aumenta el contador.
      await movieToReturn.save();
      res.json({ message: "PELICULA DEVUELTA CORRECTAMENTE", movie: movieToReturn });
    }
    else{
      return res.status(404).json({error: "NO SE PUEDE DEVOLVER OTRA COPIA, ¡YA TENEMOS TODAS LAS COPIAS DE ESA PELICULA!"});
    }

  }catch(err){
    res.status(400).json({ error: err.message });
  }
};

// 8. Subir/reemplazar carátula (multipart).
export const uploadMovieCover = async (req, res) => {
  res.status(501).json({ error: "ERROR"});
};

// 9. Obtener imagen de carátula.
export const getMovieCover = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie || !movie.cover) {
      return res.status(404).json({ error: "Carátula no encontrada" });
    }
    const filePath = `archivos/${movie.cover}`;
    res.sendFile(filePath, { root: process.cwd() });
  } catch (err) {
    res.status(500).json({ error: "ERROR AL OBTENER LA CARÁTULA" });
  }
};

// 10. Top 5 más alquiladas
export const getTopMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ timesRented: -1 }).limit(5);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "ERROR -> NO SE HA PODIDO OBTENER EL TOP 5" });
  }
};

// 11. Upload.
export const uploadCover = async (req, res) => {
  try {
    const movieToUpload = await Movie.findById(req.params.id);
    if (!movieToUpload) {
      return res.status(404).json({ error: "ESA PELICULA NO EXISTE"});
    }

    // SI YA TENIA CARATULA -> LA BORRAMOS.
    if (movieToUpload.cover) {
      const vieja = path.join('uploads', movieToUpload.cover);
      if (fs.existsSync(vieja)) {
        fs.unlinkSync(vieja);
      }
    }

    movieToUpload.cover = req.file.filename;
    await movieToUpload.save();
    res.json({ message: "¡¡CARATULA SUBIDA!", cover: movieToUpload.cover });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 12. Obtener imagen de la carátula.
export const getCover = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie ||!movie.cover) {
      return res.status(404).json({ error: "NO ENCONTRADA"});
    }
    const filePath = path.join('uploads', movie.cover);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "¡ARCHIVO NO ENCONTRADO!"});
    }
    res.sendFile(path.resolve(filePath));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};