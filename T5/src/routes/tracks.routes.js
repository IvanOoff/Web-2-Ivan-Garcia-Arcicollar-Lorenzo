import express from 'express';
import * as tracksController from '../controllers/tracks.controller.js';

const router = express.Router();

router.get('/', tracksController.getTracks);
router.get('/:id', tracksController.getTrackById);
router.post('/', tracksController.createTrack);
router.put('/:id', tracksController.updateTrack);
router.delete('/:id', tracksController.deleteTrack);

export default router;
