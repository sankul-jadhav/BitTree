"use client"
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";



export default function Home() {
  const router = useRouter();
  const [text, setText] = useState("")

  const createTree = (params) => {
    router.push(`/generate?handle=${text}`)
  }


  return (
    <main className="">
      <section className="min-h-[100vh] bg-[#254f1a] grid grid-cols-2">

        <div className=" flex flex-col gap-2  justify-center ml-[10vw]">
          <p className="text-yellow-300 font-bold text-4xl">Everything you </p>
          <p className="text-yellow-300 font-bold text-4xl">are. In one, simple link in bio.</p>
          <p className="text-yellow-300 font-bold text-4xl">simple link in bio.</p>
          <p className="text-yellow-300 text-xl my-4">Join 70M+ people using BitTree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>

          <div className="input flex gap-4">
            <input value={text} onChange={(e) => setText(e.target.value)} className="py-2 px-2 focus:outline-green-800 rounded-md bg-white" type="text" placeholder="Enter your Handle" />
            <button onClick={() => createTree()} className="bg-pink-300 rounded-full px-4 py-4 font-semibold">Claim Your BitTree</button>
          </div>
        </div>

        <div className=" flex flex-col items-center justify-center mr-[10vw]">
          <img src="/home.png" alt="home page image" />
        </div>

      </section>
      {/* <section className="min-h-[100vh] bg-red-500 ">

      </section> */}
    </main>
  );
}
