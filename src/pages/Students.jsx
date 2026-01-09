import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import StudentsForm from "../components/StudentsForm";

function Students() {
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false)
    const [students, setStudents] = useState([]) //this state use to show data in table
    const[sdata, setsdata] = useState({});

// this is to get data of students from db to show on table.
    const getStudents = async () => {
        const re = await fetch("http://localhost:5500/student", {
            method: "GET",
            headers: { "Content-type": "Application/json" }
        })
        const data = await re.json();
        console.log(data);
        setStudents(data) //saving data in setStudents([]);
    }
    useEffect(() => {
        getStudents()
    }, []);
    
   // delete method.
   const deleteStudent = async(id)=>{
    const re = await fetch(`http://localhost:5500/student/${id}`,{
        method:"DELETE",
        headers:{"Content-Type":"Application/json"}
    })
    const data = await re.json()
    console.log(data);
    getStudents();

   }
   //get single student data using id --------to perform edit method 
   const singleStudent = async(id)=>{
    const re = await fetch(`http://localhost:5500/student/${id}`,{
        method:"GET",
        headers:{"Content-Type":"Application/json"}
    })
    const data = await re.json();
    console.log(data);
    setsdata();
    edit();
   }
    function edit() {
        setEditMode(true);
        setShowForm(true);

    }
    return (
        <>
            <div className=" flex h-screen bg-gray-400">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <div className="bg-gray-200 h-32 flex justify-between items-center p-5">
                        <h1 className="font-extrabold">Students</h1>
                        <button onClick={getStudents}>get data</button>
                        <button onClick={() => {
                            setEditMode(false)
                            setShowForm(true)
                        }} className="bg-blue-600 rounded-3xl p-2
                         text-amber-50 hover:bg-blue-700">Add Students</button>
                    </div>
                    {/* //table of content */}
                    <div className="bg-white shadow p-4 text-gray-800 flex-1 overflow-auto">
                        <h2 className="text-lg font-semibold mb-3">Students</h2>

                        <table className="w-full text-left table-auto border-collapse">
                            <thead>
                                <tr className="text-sm text-gray-600 border-b">
                                    <th className="py-2 px-2">Sr. No</th>
                                    <th className="py-2 px-2">Teacher Id</th>
                                    <th className="py-2 px-2">Name</th>
                                    <th className="py-2 px-2">Email</th>
                                    <th className="py-2 px-2">CT Name</th>
                                    <th className="py-2 px-2">Class</th>
                                    <th className="py-2 px-2">Mobile</th>
                                    <th className="py-2 px-2 text-center">Edit</th>
                                    <th className="py-2 px-2 text-center">Delete</th>
                                </tr>
                            </thead>

                            <tbody>
                                {
                                    students.map((s, i) => (
                                        <tr key={s._id} className={i % 2 === 0 ? "bg-gray-100" : ""}>
                                            <td className="py-2 px-2">{i + 1}</td>
                                            <td className="py-2 px-2">{s.teacherId}</td>
                                            <td className="py-2 px-2">{s.name}</td>
                                            <td className="py-2 px-2">{s.email}</td>
                                            <td className="py-2 px-2">{s.CTname}</td>
                                            <td className="py-2 px-2">{s.class}</td>
                                            <td className="py-2 px-2">{s.mobile}</td>

                                            {/* Edit Button */}
                                            <td className="py-2 px-2 text-center">
                                                <button onClick={edit} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                                                    Edit
                                                </button>
                                            </td>

                                            {/* Delete Button */}
                                            <td onClick={()=> deleteStudent(s._id)} className="py-2 px-2 text-center">
                                                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {
                showForm ? <StudentsForm edit={editMode} reload = {getStudents} sdata={sdata} onclose={() => {
                    setShowForm(false)
                    setEditMode(false)
                }} /> : null
            }
        </>
    )
}
export default Students;