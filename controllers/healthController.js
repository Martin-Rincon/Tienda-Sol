class HealthController {
    checkHealth(req, res, next) {
        res.send("ok")
    }
}


export default new HealthController();