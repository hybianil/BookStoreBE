const multer = require("multer");

const storage = multer.diskStorage({
  // to tell on which place the file should be saved
  // cb means a call back fn
  // callback fn is used to provie operations
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  //custom name to fill
  filename: (req, file, cb) => {
    let date = Date.now();
    cb(null, `bookstore-${date}-${file.originalname}`);
  },
});

const fileFilter = (res, file, cb) => {
  if (
    file.mimetype == "application/pdf" 
  
  ) {
    cb(null, true);
  } else {
    cb(null, false);
  }
};


const resumeMulterMiddleware = multer({storage,fileFilter})

module.exports =  resumeMulterMiddleware 