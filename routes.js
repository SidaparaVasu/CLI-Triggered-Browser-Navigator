import express from "express";
import { root, homeLogic, healthyLogic, aboutLogic } from "./api.js";

const router = express.Router();

router.get("/", (req, res) => {
    res.send(root());
});

router.get("/home", (req, res) => {
    res.send(homeLogic());
});

router.get("/healthy", (req, res) => {
    res.send(healthyLogic());
});

router.get("/about", (req, res) => {
    res.send(aboutLogic());
});

router.use((req, res) => {
    res.status(404).send("Invalid API");
});

export default router;