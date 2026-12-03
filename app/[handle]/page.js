import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";


export default async function Page({ params }) {
    const { handle } = await params

    const client = await clientPromise;
    const db = client.db("linktree")
    const collection = db.collection("links")

    //If the handle is already claimed, you cannot create the liktree
    const item = await collection.findOne({handle: handle})
    if (!item) {
        return notFound()
    }
    console.log(item);
    

    // // for reference item
    // const item2 = {
    //     //_id: ObjectId('6ae5cfb38997a8b91074cca1'),
    //     links: [
    //         {
    //             link: 'https://www.facebook.com/',
    //             linktext: 'facebook'
    //         },
    //         {
    //             link: 'https://www.instagram.com/',
    //             linktext: 'instagram'
    //         },
    //         {
    //             link: 'https://x.com/',
    //             linktext: 'x'
    //         }
    //     ],
    //     handle: 'ritya',
    //     pic: 'https://getwallpapers.com/wallpaper/full/c/7/1/460702.jpg'
    // }

    return <div className="flex min-h-screen bg-purple-400 justify-center items-start py-10">
        <div className="photo flex flex-col justify-center items-center gap-4">
            <img className="rounded-full" width={100} src={item.pic} alt="" />
            <span className="font-bold text-xl">@{item.handle}</span>
            <span className="w-80 text-center ">{item.desc}</span>
            <div className="links">
                {item.links.map((item, index) => {
                    return <Link key={index} href={item.link}><div className="hover:scale-105 hover:shadow-gray-500 transition-all duration-300 min-w-96 flex justify-center bg-purple-200 shadow-lg py-2  px-4 my-3  rounded-xl " >
                        {item.linktext}
                    </div></Link>
                })}
            </div>
        </div>

    </div>
}