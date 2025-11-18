import client from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
    params : Promise<{ id : string}>
}

export default async function BlogPage({params} : PageProps) {

    const { id} = await params;
    const blogId = parseInt(id)

if(isNaN(blogId)){
    notFound()
};

const blog = await client.blog.findUnique({
    where : {
        id : blogId
    },
    include : {
        user : {
            select : {
                email : true
            }
        }
    }
})

if(!blog){
    notFound()
}

return (
    <div>
<Link href={"/dashboard"}>Back to Dashboard</Link>

<h1>{blog.title}</h1>

<div>
    <p>
        {blog.Content}
    </p>
</div>
    </div>
)

}