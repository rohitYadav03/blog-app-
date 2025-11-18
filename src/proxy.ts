import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken"

export  async function proxy(req: NextRequest){
console.log("middleware called -----------");

const token = (await cookies()).get("token")?.value;

console.log("req url : ", req.url);

if(!token){
    return NextResponse.redirect(new URL("/", req.url))
}


try {
    jwt.verify(token, process.env.JWT_SECRET as string)
} catch (error) {
    return NextResponse.redirect(new URL("/login", req.url))
}

return NextResponse.next()
}

export const config = {
    matcher : ["/dashboard", "/blog/:path*"]
}