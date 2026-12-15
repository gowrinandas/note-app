"use client"

import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { useState } from "react"
import { useEffect } from "react"
import { useParams } from "next/navigation"
import { FaNoteSticky } from "react-icons/fa6";
import { FaXmark } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import Link from "next/link";
import toast from "react-hot-toast";


export default function Updatenotes(){

    const {status} = useSession()
    const [noteDetails,setNoteDetails]=useState({
            title:"",description:"",color:""
        })

        const {id}=useParams()

        const viewNote=async()=>{
            const res=await fetch(`/api/notes/${id}`)
            const serverResponse=await res.json()
            setNoteDetails(serverResponse)
        }
              
        // console.log(noteDetails)

        
        const updateNote=async()=>{
        const {title,description,color}=noteDetails
        if(!title||!description||!color){
            toast.error("PLEASE FILL MISSING FIELDS")
        }else{
            const res=await fetch(`/api/notes/${id}`,{
                method:"PUT",
                body:JSON.stringify(noteDetails)
            })
            console.log(res)

            if(res.status==200){
                toast.success("Note Updated")
                redirect('/Notes')
            }
        }
    }
        useEffect(()=>{
            viewNote()
        },[])

        if(status=="loading"){
            return <p className="text-center mt-10 text-2xl ">Loading...</p>
        }
        if(status=="unauthenticated"){
            redirect('/Login')
        }


    return(
        <div>
            <div className="md:mx-40 m-5">
                <div className="mb-10 flex justify-between items-center">
                    <Link href={'/Notes'} className="text-xl flex items-center text-blue-300"><FaNoteSticky /><span className="ms-2">Notes</span></Link>
                </div>
                <div className="flex items-center justify-center md:mt-20 mt-5">
                    <div className="border border-gray-200 p-5 rounded w-100">
                        <h1 className="text-2xl font-bold text-blue-400">Notes</h1>
                        <p className="text-gray-800">Update Notes</p>
                        <div className="my-5 flex justify-between items-center">
                            <button onClick={viewNote} className="font-bold text-xl" ><FaXmark /></button>
                            <button onClick={updateNote} className="bg-red-400 rounded-xl text-white px-2 flex items-center" >Update<FaCheck className="ms-2"/></button>
                        </div>
                        <div className="flex my-7">
                            <h3 className="text-sm text-gray-300">Theme</h3>
                            <div className="flex justify-evenly items-center w-full">
                                <div onClick={()=>setNoteDetails({...noteDetails,color:"yellow"})} className={noteDetails.color=="yellow"?"p-2  bg-yellow-300 border w-5 h5 rounded-full cursor-pointer":"p-2  bg-yellow-300 w-5 h5 rounded-full cursor-pointer"}></div>
                                <div onClick={()=>setNoteDetails({...noteDetails,color:"red"})} className={noteDetails.color=="red"?"p-2  bg-red-300 w-5 h5 border rounded-full cursor-pointer":"p-2  bg-red-300 w-5 h5 rounded-full cursor-pointer"}></div>
                                <div onClick={()=>setNoteDetails({...noteDetails,color:"green"})} className={noteDetails.color=="green"?"p-2  bg-green-300 w-5 h5 border rounded-full cursor-pointer":"p-2  bg-green-300 w-5 h5 rounded-full cursor-pointer"}></div>
                                <div onClick={()=>setNoteDetails({...noteDetails,color:"blue"})} className={noteDetails.color=="blue"?"p-2  bg-blue-300 w-5 h5 border rounded-full cursor-pointer":"p-2  bg-blue-300 w-5 h5 rounded-full cursor-pointer"}></div>
                            </div>
                        </div>
                        <div className="mt-5 mb-3 w-full">
                            <input value={noteDetails.title}  type="text" onChange={e=>setNoteDetails({...noteDetails,title:e.target.value})} placeholder="Title" className="rounded p-3 w-full" />
                        </div>
                        <div className=" mb-3 w-full">
                            <textarea value={noteDetails.description} onChange={e=>setNoteDetails({...noteDetails,description:e.target.value})} placeholder="Description" rows={5} className="rounded p-3 w-full" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}