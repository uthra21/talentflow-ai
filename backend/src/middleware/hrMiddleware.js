const allowHR = (req, res, next) => {
    if (req.user.role !== "HR") {
        return res.status(403).json({
            message: "access denied"
        });
    }
    next();
};

module.exports = allowHR;