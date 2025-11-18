import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken"
import { email } from "zod";

interface JWTPaylod {
    id : number,
    email : string
}

export default async function getCurrentUser(){
    const token = (await cookies()).get("token")?.value;

    if(!token){
        redirect("/login")
    }

try {
    
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET!) as JWTPaylod;
console.log("verify token : ", verifyToken);

if(!verifyToken){
    redirect("/login")
}

return {
    id : verifyToken.id,
    email : verifyToken.email
}
} catch (error) {
    redirect("/login")
}
}