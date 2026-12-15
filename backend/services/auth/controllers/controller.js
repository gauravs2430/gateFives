import { getAuth } from "firebase-admin/auth";
import app from "../config/firebase.js";
import User from "../models/user.model.js";
import crypto from "node:crypto";


export const login = async (req, res) => {
  try {
    const { token } = req.body;
    const decoded = await getAuth(app).verifyIdToken(token);
    const user = await User.findOne({
      firebaseUID: decoded.uid,
    });

    if(!user){
        // creating new user
        const user = await User.create({
            firebaseUID: decoded.uid,
            username: decoded.name,
            email: decoded.email,
            avatar: decoded.picture
        })

        // storing login session
        const sessionID = crypto.randomUUID()
        res.cookie("session", sessionID, {
            maxAge: 3*24*60*60*1000,
            secure: false,
            httpOnly: true,
            sameSite:"strict"
        })

        // return response
        return res.status(200).json({
            message: `New User created`,
            user: user
        })
    }

    const sessionID = crypto.randomUUID()
    res.cookie("session", sessionID,{
        maxAge: 3*24*60*60*1000,
        secure: false,
        httpOnly: true,
        sameSite: "strict"
    })

    return res.status(200).json(user)

  } catch (error) {
    console.log( `error : ${error}`)

    return res.status(401).json({
        message: `error ${error}`
    })
  }
};
