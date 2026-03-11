"use client";

import useCounterStore from "@/stores/useCounterStore";

export default function CouterPage() {
  const { count, increment, decrement } = useCounterStore();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
   
      <button className="mr-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={increment}>Increment</button>
      <h1>Count: {count}</h1>
      <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600" onClick={decrement}>Decrement</button>
      {/* <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600" onClick={reset}>Reset</button> */}
    </div>
  )
}