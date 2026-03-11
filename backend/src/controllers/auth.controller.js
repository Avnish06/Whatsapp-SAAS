import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { User } from "../Models/user.models.js";

const generateToken = async (userId) => {
   const token = await jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" })
   return token;
}
const cookiesoption = {
   httpOnly: true,
   secure: false,
   maxAge: 7 * 24 * 60 * 60 * 1000
}

/* ========== GOOGLE AUTH (Login or Signup via Firebase) ========== */
export const googleAuth = async (req, res) => {
   try {
      const { name, email, photoURL, googleId } = req.body;

      if (!email || !googleId) {
         return res.status(400).json({ message: "Google credentials missing" });
      }

      // Find user by email or googleId
      let user = await User.findOne({ $or: [{ email }, { googleId }] });

      if (!user) {
         // First-time Google sign-in: create the user
         user = await User.create({
            username: name,
            email,
            googleId,
            photoURL,
            phoneno: null,
            password: "", // no password for Google users
         });
      }

      const token = await generateToken(user._id);
      res.cookie("token", token, cookiesoption);

      return res.status(200).json({
         message: "Google login successful",
         user,
      });
   } catch (error) {
      console.error("GOOGLE AUTH ERROR:", error);
      return res.status(500).json({
         message: "Google authentication failed",
         error: error.message,
      });
   }
};

export const Signup = async (req, res) => {
   try {
      let { username, email, password, phoneno } = req.body
      if (!username || !email || !password || !phoneno) {
         return res.status(400).json({ message: "Input  is missing" })
      }
      const existingUser = await User.findOne({ email })
      if (existingUser) {
         return res.status(400).json({ message: "User is already signedup" })
      }
      password = await bcrypt.hash(password, 10)
      const user = await User.create({
         username,
         email,
         password,
         phoneno
      })

      const token = await generateToken(user._id)
      res.cookie('token', token, cookiesoption)

      return res.status(200).json({ message: "User signedUp Successfully", user })
   } catch (error) {
      return res.status(500).json({ message: "Something went wrong while Signedup" })
   }

}
export const login = async (req, res) => {
   try {
      const { email, password, phoneno } = req.body
      let user = await User.findOne({ email })
      if (!user) {
         return res.status(400).json({ message: "User doesnot exist" })
      }
      const comparePasword = await bcrypt.compare(password, user.password)
      if (!comparePasword) {
         return res.status(400).json({ message: "password is not correct" })
      }

      const token = await generateToken(user._id)
      res.cookie("token", token, cookiesoption)

      res.status(200).json({ messsage: "User logged in successfully" })
   } catch (error) {
      return res.status(500).json({ message: "Something went wrong while logging you" })
   }
}
export const updateProfile = async (req, res) => {
   try {
      const userId = req.userId;
      const { username, phoneno, whatsappAccessToken, whatsappPhoneNumberId, whatsappBusinessAccountId } = req.body;

      const user = await User.findByIdAndUpdate(
         userId,
         {
            username,
            phoneno,
            whatsappAccessToken,
            whatsappPhoneNumberId,
            whatsappBusinessAccountId
         },
         { new: true }
      ).populate("plan");

      if (!user) {
         return res.status(404).json({ message: "User not found" });
      }

      return res.status(200).json({ message: "Profile updated successfully", user });
   } catch (error) {
      console.error("UPDATE PROFILE ERROR:", error);
      return res.status(500).json({ message: "Failed to update profile", error: error.message });
   }
};

export const logout = async (req, res) => {
   try {
      res.clearCookie("token", {
         httpOnly: true,
         sameSite: true,
         secure: false
      })
      return res.status(200).json({ message: "Logout Successfully" })
   } catch (error) {
      return res.status(500).json({ message: "Something went wrong while logging you out!!" })
   }
}

export const getProfile = async (req, res) => {
   try {
      const userId = req.userId;
      const user = await User.findById(userId).populate("plan");
      if (!user) {
         return res.status(404).json({ message: "User not found" });
      }
      return res.status(200).json({ user });
   } catch (error) {
      console.error("GET PROFILE ERROR:", error);
      return res.status(500).json({ message: "Failed to fetch profile", error: error.message });
   }
}
export const forgotPassword = async (req, res) => {

   let otp = ""

   for (let i = 0; i < 4; i++) {
      otp += Math.floor(Math.random() * 10)
   }










}

