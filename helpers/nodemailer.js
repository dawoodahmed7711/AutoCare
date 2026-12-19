import nodemailer from "nodemailer";
import crypto from "crypto";
import User from "@/models/userschema";

const sendemail = async({email ,  emailtype , userId})=>{
   try {
    const token   =  crypto.randomBytes(32).toString("hex")
    const expiry = Date.now()+60*60*1000

    if(emailtype === "VERIFY"){
        await User.findByIdAndUpdate(userId , {
            VerifyToken: token,
        VerifyTokenExpiry: expiry
        })
    }

    const transporter = nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.USER_MAIL,
            pass:process.env.USER_PASS
        }
    })

    const mailOptions = {
        from:process.env.EMAIL_FROM,
        to:email,
        subject:"Verfiy Your Email",
        html: `
        <h2>Email Verification</h2>
        <p>Click the link below to verify your email:</p>
        <a href="${process.env.NEXT_PUBLIC_URL}/api/user/verifyemail?token=${encodeURIComponent(token)}">
          Verify Email
        </a>
      `
    }
    const mailResponse = await transporter.sendMail(mailOptions)

    return mailResponse
   } catch (error) {
    throw new Error(error.message)
   }
}
export default sendemail;