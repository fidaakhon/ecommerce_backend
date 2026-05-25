import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./public/uploads");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
        path.extname(file.originalname)
    );
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes =
    /jpg|jpeg|png|webp/;

  const isValid =
    allowedTypes.test(
      path.extname(file.originalname)
        .toLowerCase()
    );

  if (isValid) {
    cb(null, true);
  } else {
    cb(
      new Error("Only image files allowed")
    );
  }
};

const upload = multer({
  storage,
  fileFilter,
});

export default upload;