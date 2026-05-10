import { useState } from "react"

function Random()
{
     const[random,setrandom]= useState()
      const[msg,setmsg]= useState(true)
    
     const handleChange=()=>
     {
        const rnum= Math.floor(Math.random()*100)+1;
        setrandom(rnum)
        setmsg(false)
        }

    return(
        <>
        {
            msg?<div className="rnum">
                <h1 className="rnum_header">RANDOM NUMBER</h1>
                <p>Generate a random number in the range of 0 to 100</p>
                <h1 className="rnum_header2">No number generated yet!</h1>
                <button onClick={handleChange}>Random Number Generator</button>
                </div>
               
               :<div className="random">
                <h1 className="random_h1">RANDOM NUMBER</h1>
                <p>Generate a random number in the range of 0 to 100</p>
                <h1 className="random_h2">{random}</h1>
                <button onClick={handleChange}>Random Number Generator</button>
        </div>
}
        </>
    )
}

export default Random