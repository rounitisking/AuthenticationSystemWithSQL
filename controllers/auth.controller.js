// if i am only writing the if statement then i will be requiring the return statement but if i am writing the cod ewith else statement also then return statement is not needed
//we need to create a client first which will connect with the user model and write the sql code for us 
// we need to notice one thing ki ham data kis fromat mai bhej rahe hai a vo kis format mai acceot kr raha hai and vo is formt mai data send kr raha hai 
//when we are sening token form jwt and crypto the difference is that in crypto it is a normal string but in jwt we send data also which is called as payload
//statefull authenticaiton - symetric encryption --- (it uses sessions token ) -- ismai ham user ki details like email and password ko server mai store krte hai and user ko ek session id dete hai jisse usse ye server k deta hai then server verifies the sessions id , ismai dikkat hai scaling ki - horizontal - server ke paas data hai agar server band then data is lost or baar baar server ko data verify krna hai used in banking industry where session login is required 
//statefull auth mai error yeiye hai ki agar multiple servers hue tho ek server pe tho tumhara session hai but ek pe nhi hai so agar req random servers pe jayegi tho sessions bar baar dena hoga jisse eak bi ho skta hai so in sticky sessions we write a logic in which a user is dedicated to the specific server , also helps in load balancing 
//stateless authentication - asymtric encryption ---  (it uses encryption decryption by jwt) - ismai ye hota hai ki server user ka data ek token mai store kr deta hai and uss token ko cookies mai store kr deta hai matlab user ko de deta hai and apne paas bas secret ke rakhta hai jiss key se usne encryption kiya hai so when the user comes it gives the token and the server juust verif the secret key ki kis key se encryption hua hai if the key is matched then the user is logged in 

//standard way for authentication

//internet auth works on two structue - openID connect and SAML 
//wokrig of the openid -- Accha question hai 👍.
// 1. **User ki private key kabhi bhi share nahi hoti.**

//    * Private key sirf us insaan ke paas hoti hai jiske liye generate hui hai.
//    * Google tumhe user ki **private key** kabhi nahi dega.

// 2. **OIDC / JWT verification ka scene:**

//    * Jab tum Google se login karate ho (OAuth + OIDC flow), Google tumhare server ko ek **ID Token** deta hai (ye ek JWT hota hai).
//    * Ye JWT **Google ke private key** se sign hota hai.
//    * Tumhare paas sirf token aata hai, aur tumhe check karna hai ki ye sachme Google ne sign kiya hai ya kisi ne fake banaya hai.

// 3. **Verification kaise hota hai?**

//    * Google apni **public keys** expose karta hai (JWKS endpoint hota hai).
//    * Tum apni app/server se Google ki public key fetch karte ho.
//    * Fir tum JWT verify karte ho us public key se. Agar valid nikla to iska matlab token genuinely Google ne hi issue kiya hai.

// 👉 To keys do type ki hain:

// * **Google’s private key:** Sirf Google ke paas hoti hai, isse wo JWT sign karta hai.
// * **Google’s public key:** Public hoti hai, isse koi bhi verify kar sakta hai ki token Google ka sign hai.

// ---

// 🔑 **Important point:**

// * Yaha “user ki private key” ka concept nahi hai.
// * Ye pura signing/verification Google ke key pair (private/public) pe hota hai.



//if i am building my own authenication service then
// the i should have app.get("/.well-known/openid-configuration",(req, res)=>{
    //                           res.json({
    //                              yaha pr vo sara data hoga same as in google like issuer kon hai and etc -- ye ek tarah kasystem hai ki kis service ke liye konse url mai jao
    //                       })})
// and ismai ek field hogi jwks_uri jismai mainne user ki public key store kri hogi so mai app.get route banake json mai vo public key ko json mai bhej dunga jab merepe req ayegi 


//jwt.sign mai jo ham data send krte hai unhe claims kehte hai and it has a standard - 1. sub - a unique id of the user  2. iss - issuer - isse ye hoga ki mereko issuer pata hai fir uske piche mai well-known vali url lagaunga then public key le lunga then by that i can verify the user, so just by the jwt token user gets verified
//SAML - works with XML  and opnenid-connect works with the json

// how google gives a token to any company - oAuth2 -- uske liye apna appication google ke developer console mai register krvana hota hai and the token is verified by openid - connect 

//acces and refresh token -- 


// ### 1. Jab user Google ke through login karta hai

// * Google tumhari app ko **tokens** deta hai:

//   * **ID Token (JWT):** proof ki ye user Google se authenticated hai.
//   * **Access Token:** Google APIs ko call karne ke liye (short-lived).
//   * **Refresh Token:** ek “long-lived key” jisse tum naye access tokens mang sakte ho.

// ---

// ### 2. **Access Token**

// * Ye short time ke liye valid hota hai (e.g. Google APIs ke liye 1 hour, tumhare assumption me 1 min bhi ho sakta hai).
// * Jab tak ye valid hai, tumhari app directly Google API call kar sakti hai.
// * Jab expire ho jata hai → tumhare paas kaam ka nahi rehta.

// ---

// ### 3. **Refresh Token**

// * Ye zyada long-lived hota hai (kabhi kabhi months/years tak).
// * Refresh token se tum **naya access token** le sakte ho bina user ko dobara login karwaye.
// * IMPORTANT: Google **ek hi refresh token deta hai pehle login ke time** (har bar naya nahi deta). Jab tum access token refresh karte ho, tumhe **sirf naya access token** milega, refresh token wohi purana rehta hai (jab tak revoke na ho).

// ---

// ### 4. **Logout / Expiry**

// * Agar user browser band kar deta hai, tumhare paas refresh token abhi bhi server pe saved ho to tum phir se access token le sakte ho.
// * Agar refresh token **expire** ho gaya ya user ne manually consent revoke kar diya (Google account settings me) → fir app user ko dobara login karwana padega.

// ---

// ### 🔑 Corrected Understanding (simple line me):

// * **Access token:** short-lived, baar-baar expire hota hai.
// * **Refresh token:** long-lived, tumhe naya access token dilata hai (har bar naya refresh token nahi milta).
// * **Logout:** tab hoga jab refresh token bhi expire/revoke ho jaye.



// ### Case: **Refresh token khatam ho gaya / revoke ho gaya**

// * Refresh token ek **long-lived secret** hota hai, lekin permanent nahi hota.
// * Agar vo **expire** ho jaye ya user ne revoke kar diya (Google account settings me → "remove app access")…
// * Tumhari app **naye access token nahi le paayegi**.

// ---

// ### Fir kya karna padega?

// 👉 **User ko dobara login karna padega** through Google (authorization flow start karke).

// * Matlab tum usse phir se **authorization\_endpoint** pe bhejte ho.
// * User consent dega → tumhe naya **authorization code** milega → naya **refresh token** (aur access token) mil jayega.

// ---

// ### Important points:

// * Agar user sirf website pe active hai (activity kar raha hai), lekin **refresh token expire** ho gaya hai → activity fail hogi (kyunki access token nahi ban paayega).
// * Tab tumhe user ko **force login** karwana padega → “Your session expired, please login again”.
// * Access token auto-renew ho sakta hai refresh token se, **but refresh token khatam hone ke baad only re-login se hi milega**.

// ---

// ### Simple Line Answer:

// * **Refresh token khatam hone ke baad website automatic naya nahi bana sakti.**
// * **User ko dobara Google login karna padega** taaki naya refresh token issue ho.

// ---

// ⚡ Rounit, kya tu chahta hai mai ek **real user experience example** dikhau (jaise YouTube, Gmail ya Spotify me kaise hota hai jab session expire ho jata hai)?



import {prismaClient} from "@prisma/client"
import { errorResponse , successResponse } from "../response/User.response.js"
import bcrypt from "bcryptjs"
import crypto from "crypto"
import nodemailer from "nodemailer"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"
const prisma = new prismaClient()
dotenv.config()

const registerUser = async (req , res)=>{
    // we have to create a hook before saving the password

    const {name , email , password , phoneNumber} = req.body

    if(!name || !email  || !password || !phoneNumber){
       return errorResponse(req, res , "all fields are required")
    }

    // validation of the password - 6 character long and a special charater should be there 
    
    const password_length = password.length 
    const array_symbol = ["@" , "$" , "#" ," %" , "&"]
    let passwordCharTrue = false

    if(password_length >= 6){
        for(let i =0 ; i < array_symbol.length ; i++){
           for(let j =0 ; j < password.length ; j++ ){
            if(array_symbol[i] == password[j]){
                passwordCharTrue = true
            }
           }
        }

        if(!passwordCharTrue){
            return errorResponse(req, res ,"no special character in password")
        }
    }
    else{
       return  errorResponse(req, res ,"password is less or not equal to 6 character")
    }


    // validation of the email
     let emailCharTrue = false
     let isbreak = false
    for(let i =0 ; i < array_symbol.length ; i++){
           for(let j =0 ; j < email.length ; j++ ){
            if(array_symbol[i] == email[j]){
                emailCharTrue = true
                isbreak = true
                break;
            }
           }
           if(isbreak){
            break;
           }
        }
        
    if(!emailCharTrue){
       return  errorResponse("@ is missing in email")
        
    }


    //validation of the phone number
    if(phoneNumber.length < 10){
        return errorResponse(req, res , "phone number is not valid plz enter a 10 digit phone number")
    }


try {
    
        // now check if the user already exsist
        const user_exsist = await prisma.user.findUnique({
            where : {email}
        })
    
        if(user){
            return errorResponse(req, res , "user already exsist in the database no registration required")
        }


        //creating a hhook to hash the password
        const hashPassword = await bcrypt.hash(password , 10)


        //creating a verification token and sending it 
        const token = await crypto.randomBytes(32).toString("hex")

        
        
        //sending the verifiation token through email

        const transporter = nodemailer.createTransport({
                         host: process.env.HOST,
                         port: process.env.PORT_EMAIL,
                         secure: false, // true for 465, false for other ports
                         auth: {
                         user: process.env.USER,
                         pass: process.env.PWD,
                          },
                    });
        
                    const mailOption = {
                     from: process.env.SENDER_EMAIL,
                     to: user.email,
                     subject: "verification token",
                     text: `click on the following link to verify http://1270.0.1:3000/api/v1/users/verificationToken/${token}`,
                    //  html: "<b>Hello world?</b>", // HTML body
                    }    
                    
                    const info = await transporter.sendMail(mailOption); 

    
        const newUser = await prisma.user.create({
            data  : {name , email , password : hashPassword , verificationToken : token } // if i have named the variable name same as in schema then i don't have to write it with the key eg - if token ki jagah maine variable name verificationToken likha hota 
        })
    
        if(!newUser){
            return errorResponse(req, res, "error occured while registering user")
        }
            else{
            successResponse(req, res , "user successfully created")
        }


} catch (error) {
    console.log("error occured in registering the user")
}
    
}



const LoginUser = async (req, res)=>{

    const {email , password} = req.body

    if(!email || !password){
        return errorResponse(req , res , "all fields are required")

    }

    
    // validation of the password - 6 character long and a special charater should be there 
    
    const password_length = password.length 
    const array_symbol = ["@" , "$" , "#" ," %" , "&"]
    let passwordCharTrue = false

    if(password_length >= 6){
        for(let i =0 ; i < array_symbol.length ; i++){
           for(let j =0 ; j < password.length ; j++ ){
            if(array_symbol[i] == password[j]){
                passwordCharTrue = true
            }
           }
        }

        if(!passwordCharTrue){
            return errorResponse(req, res ,"no special character in password")
        }
    }
    else{
       return  errorResponse(req, res ,"password is less or not equal to 6 character")
    }


    // validation of the email
     let emailCharTrue = false
     let isbreak = false
    for(let i =0 ; i < array_symbol.length ; i++){
           for(let j =0 ; j < email.length ; j++ ){
            if(array_symbol[i] == email[j]){
                emailCharTrue = true
                isbreak = true
                break;
            }
           }
           if(isbreak){
            break;
           }
        }
        
    if(!emailCharTrue){
       return  errorResponse("@ is missing in email")
        
    }

try {
    
        //finding the user from the db on the basis of email 
        const user = await prisma.user.findUnique({
            where : email})
    
        if(!user){
            return errorResponse(req, res , "user not found")
        }
    
        // hashing the obtained password from the user
        const hashPassword = bcrypt.hash(password , 10)
    
        //verifying the password
        const verifyPwd = bcrypt.compare(password , user.password)
        if(!verifyPwd){
            return errorResponse(req, res, "enter password is wrong")
        }
    
    
        //generating a session token 
        const token = jwt.sign({id : user.id , role  : user.role},process.env.JWT_SECRET,{
            expiresIn  : "24h"
        })
    
    
        // storing the session token in the cookies
         const cookieOption = {
                            httpOnly : true,
                            secure : true,
                            maxAge : 20*60*600*1000
                        }
            res.cookie("token" , token ,cookieOption) // the third parameter in this is cookie options 
    
    
                        successResponse(req,res , "user is logined and tokn is stored in the cookies")
                 
} catch (error) {
    console.log("error is in logining the user")
}       


}


export {registerUser , LoginUser}