import jwt from 'jsonwebtoken';



const authenticateUser=(req, res, next)=>{
const {token} = req.headers;
if(!token){
    return res.json({success: false, message: "User Not Authorize"})
};

try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = token_decode.id

    next()
} catch (error) {
    console.log(error);
    
      res.json({success: false, message: "server issue"})
}

}


export default authenticateUser;