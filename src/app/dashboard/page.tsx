import client from "@/lib/db";
import getCurrentUser from "@/lib/getCurrentUser";
import Link from "next/link";


export default async function DashboardPage() {
    // get  the current user
    // const user = await getCurrentUser();

  const allBlogs = await client.blog.findMany({
    orderBy : {
        id : "desc"
    },
    include : {
        user : {
            select : {
                email : true
            }
        }
    }
  })
console.log("all blog : ", allBlogs);


return (
    <div>

<h1>All Blog</h1>
<Link href={"/blog/new"}>
<button>Create New Post</button>
 </Link>
   
   <div>
{ allBlogs.length === 0 ? ( <p> No blog yet</p>) : (

allBlogs.map((blog) => (
  <Link key={blog.id} href={`/blog/${blog.id}`}>
  <div>
<h2> {blog.title}</h2>
<p>{blog.Content.substring(0, 150)}</p>
<p> By : {blog.user.email}
    
  </p>
  </div>
  
  </Link>
  ))
)}
   </div>
   
    </div>
);
}