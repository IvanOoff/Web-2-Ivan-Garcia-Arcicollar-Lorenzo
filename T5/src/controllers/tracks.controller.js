// Controllers para tracks
export const getTracks = (req, res) => {
  res.json({ message: 'Listar tracks' });
};

export const getTrackById = (req, res) => {
  res.json({ message: 'Obtener track por ID' });
};

export const createTrack = (req, res) => {
  res.json({ message: 'Crear track' });
};

export const updateTrack = (req, res) => {
  res.json({ message: 'Actualizar track' });
};

export const deleteTrack = (req, res) => {
  res.json({ message: 'Eliminar track' });
};
