"use client"; // becuse this error.tsx use useEffect internally and any error happen in the main page.ts then it show this page 


export default function DashboardError({
    error , reset 
}: {
    error : Error & { digest ?: string};
    reset : () => void;
})  {

    return <div>
        <h2>Something went wrong</h2>
        <p>{error.message}</p>

        <button onClick={reset}>
      Try Again
        </button>
    </div>


}