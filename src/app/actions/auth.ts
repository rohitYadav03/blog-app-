"use server"

import client from "@/lib/db";
import * as z from "zod";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const loginSchema = z.object({
    email : z.string().email("Invalid email"),
    password : z.string().min(6 , "Password must be atleast 6 char")
});

export async function loginAction(prevState : any, forData : FormData){
// extract the email password from the formData 
const email = forData.get("email") as string
const password = forData.get("password") as string

// validateing the email and passowrd
const validation = loginSchema.safeParse({email, password});

console.log("after zod validtion : ", validation);


if(!validation.success){
    return {
        error : validation.error.errors[0].message
    }
}

try {
    // get the user 
    const user = await client.user.findFirst({
        where : {
            email : email
        }
    });

    if(!user){
return { error : "Invalid credentials"}
    }

    // email is coorect here , now verify the password 
    const isCorrectPassword  = await bcrypt.compare(password , user.password);

    if(!isCorrectPassword){
        return { error : "Invalid Credentials"}
    }

    const token = jwt.sign({
        id : user.id,
        email : user.email
    }, process.env.JWT_SECRET!, { expiresIn : "30d"})

    // set in the cookiee
    const cokkie  = await cookies();
    cokkie.set("token", token, {
        httpOnly : true,
        secure  : false,
        path : "/",
        maxAge : 30 * 24 * 60 * 60
    })
} catch (error) {
      return { error: "Something went wrong" };
}
redirect("/dashboard")
}

const signupSchema = z.object({
    email : z.string().email("Invalid email"),
    password : z.string().min(6, "Password must be at least 6 character")
})

export async function singupAction(prevState : any, formData : FormData) {
    console.log("signup action called");
    
    const email = formData.get("email") as string
   const password = formData.get("password") as string

   // check the email and password with zod 
   const validBody = signupSchema.safeParse({email, password});
console.log("valid body : ", validBody);

   if(!validBody.success){
    return { error : validBody.error.errors[0].message}
   };

   try {
    const existignUser = await client.user.findFirst({
        where : {
            email 
        }
    });
console.log("existing user : ", existignUser);

    if(existignUser){
        return {error : "Email alredy exists"}
    };

    // now here it come means email is new and we need to create account 
    // so for that first we will hash the password 
const hashPassword = await bcrypt.hash(password, 10)

const user =  await client.user.create({
    data : {
        email ,
        password : hashPassword
    }
})
console.log("user : ", user);


const token = jwt.sign( {id : user.id, email : user.email}, process.env.JWT_SECRET!, { expiresIn : "30d" })

const cookiee = await cookies();
cookiee.set("token", token, {
    httpOnly : true,
    secure : false,
    path : "/",
    maxAge : 30 * 24 * 60 * 60 
})
   } catch (error) {
    return { error : "Something went wrong"}
   }
   console.log("before redirect");
   
   redirect("/dashboard")
}


export async function logoutAction() {
    
   (await cookies()).delete("token");
   redirect("/")
}