const express = require("express");
const router = express.Router();

const { diabetesPredict } = require("../controllers/diabetesController");
const { heartDiseasePredict } = require("../controllers/heartDiseaseController");
const { thyroidPredict } = require("../controllers/thyroidController");

router.post("/diabetes/predict", diabetesPredict);
router.post("/heart-disease/predict", heartDiseasePredict);
router.post("/thyroid/predict", thyroidPredict);

module.exports = router;
