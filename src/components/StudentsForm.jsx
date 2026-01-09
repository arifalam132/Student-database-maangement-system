import { useState } from "react";

function StudentsForm({ onclose, edit, sdata , reload}) {
    const [name, setName]= useState("");
    const [email, setEmail] = useState("");
    const [CTname, setCTname] = useState("");
    const [Class, setClass] = useState("");
    const [mobile, setMobile] = useState("");

    //for post data on table
    const addStudents = async(e)=>{
        e.preventDefault();
        const re = await fetch("http://localhost:5500/student",{
            method: "POST",
            headers: {"Content-Type" : "Application/json"},
            body: JSON.stringify({
                name:name,
                email:email,
                CTname:CTname,
                class:Class,
                mobile:mobile
            })
        })
        const data = await re.json();
        console.log(data);
        reload()

        
    }
    return (
        <>
            <div className=" fixed top-0 left-0 h-screen w-screen flex justify-center items-center">
                <div className="bg-gray-300 w-150 h-140 flex flex-col gap-1 px-8  text-black-600">
                    <h1 className="font-bold text-3xl text-center mt-2">
                        {edit ? "Edit Student" : "Add Students"}
                    </h1>
                    <label >Name</label>
                    <input value={name} onChange={(e)=> setName(e.target.value)} type="text" placeholder="enter name" className="p-2 border-2 rounded" />
                    <label >Email</label>
                    <input value={email} onChange={(e)=> setEmail(e.target.value)}  type="text" placeholder=" enter email" className="p-2 border-2 rounded" />
                    <label>Class Teacher Name</label>
                    <input value={CTname} onChange={(e)=> setCTname(e.target.value)}  type="text" placeholder="CT name" className="p-2 border-2 rounded" />
                    <label>Class</label>
                    <input value={Class} onChange={(e)=> setClass(e.target.value)}  type="text" placeholder="class name" className="p-2 border-2 rounded" />
                    <label>Mobile </label>
                    <input value={mobile} onChange={(e)=> setMobile(e.target.value)} type="text" placeholder="mobile number" className="p-2 border-2 rounded" />



                    <div className="flex justify-center items-center mt-2">
                        <button onClick={(e)=> addStudents(e)} className="bg-blue-400 w-2xs h-10 p-2 rounded-3xl hover:bg-blue-600
                    hover:text-white">Save</button>
                        <button onClick={onclose} className="bg-red-400 h-8 w-8 ml-2.5 hover:bg-red-500">x</button>
                    </div>
                </div>

            </div>
        </>
    )
}
export default StudentsForm;