"use server"

import client from "@/lib/db";
import getCurrentUser from "@/lib/getCurrentUser";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import z from "zod";

const createBlogSchema = z.object({
    title : z.string().min(1, "Title is required").max(200, "Title should be less than 200 words"),
    content : z.string().min(10, "Content must be at least 10 characters")
})

export async function createBlogAction(prevState : any , formData : FormData){
console.log("server action called .....");

const title = formData.get("title") as string;
const content = formData.get("content") as string 

const validation = createBlogSchema.safeParse({title , content})
console.log(validation);

if (!validation.success) {
    return { error: validation.error.issues[0].message }
}

const user = await getCurrentUser()
// save the data in the db 
if(!user){
     redirect("/login")
}

try {
 
     await client.blog.create({
    data : {
        title,
         Content : content,
         userId : user.id
    }
})

// revalidatePath("/dashboard")

} catch (error) {
    return { error : "Failed to create blog"}
}

redirect("/dashboard")
}
