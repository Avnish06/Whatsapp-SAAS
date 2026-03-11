import jwt from "jsonwebtoken";

export const oauth = async (req, res, next) => {
   try {
      const token = req.cookies.token
      if (!token) {
         return res.status(401).json({ message: "Token is missing" })
      }
      const verifiedtoken = await jwt.verify(token, process.env.JWT_SECRET)
      req.userId = verifiedtoken.userId
      next()
   } catch (error) {
      return res.status(401).json({ message: "Authentication failed", error: error.message })
   }
}




