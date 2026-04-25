const {getUser} = require("../Service/auth")


async function restrictToLoggedInUserOnly(req,res,next){
    const userUid = req.cookies?.uid;

    if(!userUid) return res.status(401).json({msg:"Not Logged In"});

    const user = getUser(userUid);

    if(!user) return res.status(401).json({msg:"Not Logged In"});

    req.user = user;

    next()

}

module.exports = {restrictToLoggedInUserOnly}