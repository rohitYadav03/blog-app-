"use client"

import { useFormStatus } from "react-dom";
import { createBlogAction } from "@/app/actions/blog";
import { useActionState } from "react";

function SubmitButton() {
    console.log("submit clicked");
    
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      form="create-blog-form"
      disabled={pending}
      className={`border text-lg px-6 py-2 rounded-2xl ${
        pending 
          ? "opacity-50 bg-gray-300 cursor-not-allowed" 
          : "bg-green-400 cursor-pointer"
      }`}
    >
      {pending ? "Publishing..." : "Publish"}
    </button>
  );
}

export default function CreateBlogPage() {
  const [state, formAction] = useActionState(createBlogAction, null);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Write Your Blog ✍🏻</h1>
        <SubmitButton />
      </div>

      {state?.error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {state.error}
        </div>
      )}

      <form
      id="create-blog-form"
       action={formAction}  
        className="flex flex-col gap-4"
        >
        <input
          name="title"
          placeholder="Title"
          className="border w-full h-14 rounded-lg px-4 text-2xl"
          required
        />

        <textarea
          name="content"
          placeholder="Tell your story..."
          className="w-full h-96 border rounded-lg p-4 text-lg"
          required
        />

        {/* Hidden submit for form submission */}
        <button type="submit" className="hidden" />
      </form>
    </div>
  );
}