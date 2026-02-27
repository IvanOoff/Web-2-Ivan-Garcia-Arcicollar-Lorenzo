/*
  - Programacion Web II
  - Ejercicio T5: BlockBuster API
  - Ivan Garcia-Arcicollar Lorenzo
  - INSV / 3C
  - 27/02/2026
*/

import mongoose from 'mongoose';
const cY = new Date().getFullYear();

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2, // Minimo 2 caracteres.
    trim: true
  },
  director: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    required: true,
    min: 1888,
    max: cY
  },
  genre: {
    type: String,
    required: true,
    enum: ['Miedo', 'Comedia', 'Accion', 'Drama', 'Triste']
  },
  copies: {
    type: Number,
    default: 5,
    min: 1
  },
  availableCopies: {
    type: Number,
    default: 5,
    min: 0
  },
  timesRented: {
    type: Number,
    default: 0,
    min: 0
  },
  cover: {
    type: String,
    default: null
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: null
  }
}, {
  timestamps: true
});
export default mongoose.model('Movie', movieSchema);
