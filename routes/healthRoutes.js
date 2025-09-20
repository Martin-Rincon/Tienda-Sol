import  HealthController from "../controllers/healthController.js"
import {errorHandler} from "../middlewares/errorHandler.js"
import express from "express"

const router = express.Router()


const pathHealth = "/health-check"

router.get(pathHealth, (req, res) => {
    HealthController.checkHealth(req, res)
})

router.use(errorHandler)
// npm run start:development

export default router