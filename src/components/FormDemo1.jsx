import { useForm } from "react-hook-form";
import { useState } from "react";

function FormDemo1(){
 
    const {register,handleSubmit,setError,formState:{errors}}=useForm()

    const[Users,setUser]=useState([])


    //form submission
    const submitForm=(obj)=>{
        //the date is not after 2020
        setError("DateofBirth",{
            type:"manual",
            message:"the date not after 2020"
        })

        //update user State
        setUser([...Users,obj])
    }

    console.log(Users)
    return(
        <div className="bg-pink-500">
            <h1 className="text-2xl mb-5">User Registration Form</h1>
            <form onSubmit={handleSubmit(submitForm)}>
                <div className="mb-3">
                    <input type="text" {...register("FirstName",{required:true,minLength:4,maxLength:6})} placeholder="Enter First Name" className="border-2 bg-gray-400" />                      {
                        errors.FirstName?.type === 'required' && <p className="text-red-900">First Name required</p>
                    }
                    {
                        errors.FirstName?.type === 'minLength' && <p className="text-red-900">Min length should be 4</p>
                    }
                    {
                        errors.FirstName?.type === 'maxLength' && <p className="text-red-900">Max length should be 6</p>
                    }
                </div>
                <div className="mb-3">
                    <input type="text" {...register("LastName",{required:true,minLength:4,maxLength:6})} placeholder="Enter Last Name" className="border-2  bg-gray-400" />                      {
                        errors.LastName?.type === 'required' && <p className="text-red-900">Last Name required</p>
                    }
                    {
                        errors.LastName?.type === 'minLength' && <p className="text-red-900">Min length should be 4</p>
                    }
                    {
                        errors.LastName?.type === 'maxLength' && <p className="text-red-900">Max length should be 6</p>
                    }
                </div>
                <div className="mb-3">
                    <input type="text" {...register("Email",{required:true})} placeholder="Enter Email" className="border-2  bg-gray-400" />  
                    {
                        errors.Email?.type === 'required' && <p className="text-red-900">Email required</p>
                    }
                </div>
                <div className="mb-3">
                    <input type="date" {...register("DateofBirth",{required:true})} placeholder="Enter Date of Birth" className="border-2  bg-gray-400" />  
                    {
                        errors.DateofBirth?.type === 'required' && <p className="text-red-900">Date of Birth required</p>
                    }
                    {
                        errors.DateofBirth?.type === 'manual' && <p className="text-red-900">{errors.DateofBirth.message}</p>
                    }
                </div>
                <div>
                    <button type="submit" className="bg-yellow-400 p-3">Add New User</button>
                </div>
            </form>



        {/* table */}
        <div>
            <h1 className="mt-6 text-2xl">List of Users</h1>
            <table className="w-full border-2 border-collapse">
                <thead>
                    <tr>
                        <th className="border-2">First Name</th>
                        <th className="border-2">Last Name</th>
                        <th className="border-2">Email</th>
                        <th className="border-2">Dob</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        Users.map(userObj=><tr>
                            <td className="border-2">{userObj.FirstName}</td>
                            <td className="border-2">{userObj.LastName}</td>
                            <td className="border-2">{userObj.Email}</td>
                            <td className="border-2">{userObj.DateofBirth}</td>
                        </tr>)
                    }
                </tbody>
            </table>
        </div>
        </div>
               
    )
}

export default FormDemo1;