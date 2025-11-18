// app/page.tsx
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function HomePage() {
  // Check if already logged in
  const token = (await cookies()).get("token");
  
  if (token) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b">
        <div className="container mx-auto flex justify-between items-center p-6">
          <h1 className="font-bold text-2xl">Next.js Blog</h1>
          <div className="flex gap-4 items-center">
            <Link 
              href="/login"
              className="font-semibold text-lg hover:text-blue-500 transition"
            >
              Sign in
            </Link>
            <Link 
              href="/signup"
              className="border px-4 py-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto mt-24 flex flex-col items-center text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold text-blue-500 mb-6">
          Coding
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold text-blue-300 mb-4">
          System Design & Learning Blog
        </h2>
        <p className="text-lg text-amber-300 mb-8">
          A place to read, write, and deepen your understanding
        </p>
        
        {/* CTA Buttons */}
        <div className="flex gap-4 mt-8">
          <Link 
            href="/signup"
            className="px-8 py-3 bg-blue-500 text-white rounded-xl text-lg font-semibold hover:bg-blue-600 transition"
          >
            Start Writing
          </Link>
          <Link 
            href="/dashboard"
            className="px-8 py-3 border border-blue-500 text-blue-500 rounded-xl text-lg font-semibold hover:bg-blue-50 transition"
          >
            Browse Blogs
          </Link>
        </div>
      </main>
    </div>
  );
}