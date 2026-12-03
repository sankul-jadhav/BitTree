"use client"
import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';


const Generate = () => {
    const searchParams = useSearchParams();

    // const [link, setLink] = useState("")
    //const [linktext, setLinktext] = useState("")
    const [links, setLinks] = useState([{ link: "", linktext: "" }])
    const [handle, setHandle] = useState(searchParams.get("handle"))
    const [pic, setPic] = useState("")
    const [desc, setDesc] = useState("")

    const handleChange = (index, link, linktext) => {
        setLinks((initialLinks) => {
            return initialLinks.map((item, i) => {
                if (i == index) {
                    return { link, linktext }
                }
                else {
                    return item
                }
            })

        })
    }

    const addLink = () => {
        setLinks(links.concat([{ link: "", linktext: "" }]))
    }


    const submitLinks = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "links": links,
            "handle": handle,
            "pic": pic,
            "desc": desc
        });

        console.log(raw);

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        const r = await fetch("http://localhost:3000/api/add", requestOptions)
        const result = await r.json()
        if (result.success) {
            toast.success(result.message)
            setLinks([{ link: "", linktext: "" }]);
            setPic("")
            setHandle("")
            setDesc("")
        }
        else {
            toast.error(result.message)
        }

    }


    return (
        <>
            <ToastContainer />
            <div className='bg-[#E9C0E9] min-h-[115vh] grid grid-cols-2'>

                <div className=" col1 flex flex-col justify-center items-center text-gray-900 mx-16">

                    <div className='flex flex-col gap-3 my-1 mt-0'>

                        <h1 className='font-bold text-2xl'>Create your Linktree</h1>

                        <div className="item">
                            <h2 className='font-semibold text-lg'>Step:1 Claim your Handle</h2>
                            <div className='mx-4'>
                                <input value={handle} onChange={e => { setHandle(e.target.value) }}
                                    className='bg-white my-2 px-4 py-2 focus:outline-pink-300 rounded-4xl'
                                    type="text" placeholder='Choose a Handle' />
                            </div>
                        </div>

                        <div className="item">
                            <h2 className='font-semibold text-lg'>Step:2 Add Links</h2>
                            {links && links.map((item, index) => {
                                return <div key={index} className='mx-4'>
                                    <input value={item.linktext} onChange={e => { handleChange(index, item.link, e.target.value) }}
                                        className='bg-white mx-2 my-2 px-4 py-2 focus:outline-pink-300 rounded-4xl'
                                        type="text" placeholder='Enter link text' />
                                    <input value={item.link} onChange={e => { handleChange(index, e.target.value, item.linktext) }}
                                        className='bg-white  my-2 px-4 py-2 focus:outline-pink-300 rounded-4xl'
                                        type="text" placeholder='Enter link ' />
                                </div>
                            })}

                            <button onClick={() => addLink()}
                                className='p-5 py-2 mx-2 bg-slate-900 text-white font-bold rounded-3xl'>+Add Link</button>
                        </div>

                        <div className="item">
                            <h2 className='font-semibold text-lg'>Step:3 Add Picture and Discription</h2>
                            <div className='mx-4 flex flex-col'>
                                <input value={pic} onChange={e => { setPic(e.target.value) }}
                                    className='bg-white disabled:  my-2 px-4 py-2 focus:outline-pink-300 rounded-4xl'
                                    type="text" placeholder='Enter link to your picture' />
                                <input value={desc} onChange={e => { setDesc(e.target.value) }}
                                    className='bg-white disabled:  my-2 px-4 py-2 focus:outline-pink-300 rounded-4xl'
                                    type="text" placeholder='Enter the Discription' />
                                <button disabled={pic == "" || handle == "" || links[0].linktext == ""} onClick={() => { submitLinks() }} className='w-fit my-2 p-5 py-2 mx-2 bg-slate-900 text-white font-bold rounded-3xl disabled:bg-slate-500'>Create your BitLink</button>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="col2  h-[115vh] bg-[#E9C0E9]">
                    <img className='h-full  object-contain objf' src="/generate.png" alt="Generate your links" />
                </div>

            </div>
        </>
    )
}

export default Generate
