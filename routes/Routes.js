
const express = require("express");

const { getServices,DeleteServiceRequest,getServicesCart } = require("../controllers/serviceController");
const { GetAllProjects } = require("../controllers/projectController");
const { GetAllHeavyVehicles, AddHeavyVehicleRequest } = require("../controllers/vehicleController");
const { login, register, GetIndividualUser } = require("../controllers/authController");
const { AddQuery,RetriveQueries } = require("../controllers/queryController");
const { authenticateToken } = require("../middleware/authMiddleware");
const { AddServiceRequest,GetAllBOQ_byID } = require("../controllers/boqController");

const router = express.Router();

router.get("/services", getServices);

//getServicesCart
router.get("/services_Names", getServicesCart);

router.get("/projects", GetAllProjects);
router.get("/Review/Query", RetriveQueries);
router.get("/vehicles", GetAllHeavyVehicles);
router.post("/heavyvehiclerequests", authenticateToken, AddHeavyVehicleRequest);
router.post("/auth/register", register);
router.post("/auth/login", login);
router.post("/upload/contact", AddQuery);
router.post("/servicerequests", authenticateToken, AddServiceRequest);
router.get("/boq/:userId", authenticateToken, GetAllBOQ_byID);
router.get("/users/:userId", authenticateToken, GetIndividualUser);
router.delete("/servicerequests/:requestId", authenticateToken, DeleteServiceRequest);


module.exports = router;
