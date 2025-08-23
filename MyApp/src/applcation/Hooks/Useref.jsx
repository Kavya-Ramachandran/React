import React from 'react'

const Useref = () => {
    const [data,setdata]=useState(0);

   let refCount=useRef(0);
   function value(){
    setCount(count+1)
    refCount.current+1;
   }

  return (
    <div>

        <h2>count:{count}</h2>
      <button onClick={value}>add</button>
    </div>
  )
}

export default Useref
