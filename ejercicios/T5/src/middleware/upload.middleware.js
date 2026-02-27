/*
  - Programacion Web II
  - Ejercicio T5: BlockBuster API
  - Ivan Garcia-Arcicollar Lorenzo
  - INSV / 3C
  - 27/02/2026
*/

// MULTER CONF.
import multer from "multer";
import path from "path";

// 1. ALMACENAMIENTO.
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Carpeta donde se van a guardar los archivos.
    cb(null, "archivos/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `movie-${req.params.id}-${Date.now()}${ext}`); // EL ARCHIVO TENDRA UN NOMBRE ÚNICO.
  }
});

// 2. SOLO IMAGENES.
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|gif/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedTypes.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error("¡¡¡NO INTRODUZCAS ALGO QUE NO ES UNA IMAGEN!!!"));
  }
};

// 3. NO MAS DE 5MB
const limits ={fileSize: 5 * 1024 * 1024 };
const upload = multer({ storage, fileFilter, limits });
export default upload;
