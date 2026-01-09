function TeachersForm({onclose, isedit}){
    return(
        <>
        <div className=" fixed top-0 left-0 h-screen w-screen flex justify-center items-center">
            <div className="bg-gray-300 w-150 h-130 flex flex-col gap-2 px-4  text-black-600">
                <h1 className="font-bold text-3xl text-center mt-2"> 
                    {isedit? "Edit Teacher" : "Add Teacher"}
                </h1>
                <label >Name</label>
                <input  type="text" placeholder="enter name" className="p-2 border-2 rounded"/>
                <label >Email</label>
                <input type="text" placeholder="enter email address" className="p-2 border-2 rounded"/>
                <label >Gender</label>
                <input type="text" placeholder=" gender" className="p-2 border-2 rounded" />
                <label>Mobile</label>
                <input type="text" placeholder="mobile number" className="p-2 border-2 rounded"/>
                  <label>Address</label>
                <input type="text" placeholder="enter address" className="p-2 border-2 rounded"/>
                <div className="flex justify-center">
                    <button className="bg-blue-400 w-2xs h-10 p-2 rounded-3xl hover:bg-blue-600
                    hover:text-white">Save</button>
                    <button onClick={onclose} className="bg-red-500 h-10 w-8 ml-2">x</button>
                </div>
            </div>

        </div>
        </>
    )
}
export default TeachersForm;