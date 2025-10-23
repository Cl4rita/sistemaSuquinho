function authMiddleware(req, res, next) {
    const statusLog = req.query.statusLog
    console.log('StatusLog', statusLog)

    if(statusLog !== "true"){
        return res.status(401).json({message: 'Acesso negado, login necessário'})
    }

    next()
}

module.exports = authMiddleware