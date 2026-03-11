import { useState } from "react";

function StateDemo(){
    //State
    let [counter,setCounter]=useState(10) //it helps to rerenders  // primitive State
    let [marks,setMarks]=useState([1,2])     
    let [user,setUser]=useState({email:"test@mail.com", age:21})

    const increment=()=>{
        // setCounter(counter+1);  //rerendering //updating the state directly without changing the prev state
        setCounter(prev=>prev+1)  
        setCounter(prev=>prev+1)
        setCounter(prev=>prev+1)
    };

    const decrement=()=>{
        setCounter(counter-1);  
    };

    const reset=()=>{
        setCounter(0);
    }

    //add marks
    const addMarks=()=>{        //updating the non primitive state 
        setMarks([...marks,123]); //spread operator -it copies the original array and adds new value to it(creates copy of object and triggers rerendering)
    }

    //delete a mark
    const deleteMark=(index)=>{
        let result=marks.filter((m,i)=>i!==index)
        setMarks(result)
    }
    
    //add a property
    const updateUser=()=>{
        setUser({...user,city:"hyd"})
    }

    //delete a property
    const deleteUser=()=>{
        let {age,...rest}=user
        setUser(rest)
    }

    return(
        <div>
            <p className="text-4xl mt-10">Counter : {counter}</p>
            <button onClick={increment} className="bg-blue-300 px-5 py-2 mt-5 me-3">+</button>
            <button onClick={decrement} className="bg-blue-300 px-5 py-2 mt-5 me-3">-</button>
            <button onClick={reset} className="bg-red-600 px-5 py-2 mt-5">Reset</button>

            <h1>Marks</h1>
            {
                marks.map((m,index)=><p key={index} className="text-4xl">{m}</p>)
            }
            <button onClick={addMarks} className="bg-orange-500 px-5 py-2 mt-5 me-3">Add Marks</button>
            <button onClick={()=>deleteMark(2)} className="bg-orange-500 px-5 py-2 mt-5">Delete Marks</button>

            <h1>User</h1>
            {
                Object.values(user).map((v,index)=><p key={index}>{v}</p>)
            }
            <button onClick={updateUser} className="bg-orange-500 px-5 py-2 mt-5 me-3">update user</button>
            <button onClick={deleteUser} className="bg-orange-500 px-5 py-2 mt-5">delete user</button>
        </div>
    )
}

export default StateDemo