const { validateToken } = require("../services/authentication");

function checkForAuthenticationCookie(cookieName) {
    return (req, res, next) => {
        req.user = null;
        res.locals.user = null;

        const tokenCookieValue = req.cookies[cookieName];
        if (!tokenCookieValue) {
            return next();
        }

        try {
            const userPayLoad = validateToken(tokenCookieValue);
            req.user = userPayLoad;
            res.locals.user = userPayLoad;
        } catch (error) {
            console.log("Token error:", error.message);
        }

        return next();
    };
}

module.exports={
    checkForAuthenticationCookie
};