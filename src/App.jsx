import { useEffect, useState } from 'react'

import './App.css'

function App() {


const [countries , setCountries] = useState([])
const [inpVal , setInpVal] = useState('')
console.log(countries);


  const filtCount = countries.filter((item, index)=>{
return item.name.common.toLowerCase().includes(inpVal.toLowerCase())

  })



useEffect(() => {
  fetch('https://restcountries.com/v3.1/all?fields=name,flags')
.then((data)=>{ return data.json()})
.then((malumot)=>{ setCountries(malumot)})
 }, []);



 
  return (
    <>

<h1>Flags</h1>
<div className='ddd'>
<input type="text" placeholder='Bayroqlarni topish...' onChange={(e)=>{setInpVal(e.target.value)}} />
<button className='search' onClick={()=>searchCount()} >Qidirish</button>
   </div>



<div className='dilya'>
{countries && filtCount.map((item, index)=>{
return(
  <li key={index}> 
  <img src={item.flags.png} alt={item.name.common} /> 
  <h2>{item.name.common}</h2>
  </li>
  
)
})}

</div>


     
    </>
  )
}

export default App



