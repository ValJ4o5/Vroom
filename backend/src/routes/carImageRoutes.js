const express = require("express");
const router = express.Router();

const {
    getImagesByCar,
    createImage,
    deleteImage,
} = require("../controllers/carImageController");

router.get("/:carId", getImagesByCar);

router.post("/", createImage);

router.delete("/:id", deleteImage);

module.exports = router;