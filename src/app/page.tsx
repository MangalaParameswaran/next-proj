'use client'
import {FormEvent, useState} from 'react'
import { useRouter } from 'next/navigation'
import {useNavigate, Link} from 'react-router-dom'

export default function Home() {
  const [inputVal, setInputVal]= useState("");
  const {push} = useRouter();
  const handleSubmit= async(event: FormEvent) => {
    try {
      event.preventDefault();
      console.log('event:', inputVal)
      push(`/predict/${inputVal}`)
    } catch (error) {
      console.log('error:', error);
    }
  }
  return (
     <div className="parent">
      <div className="head">
        <h1>Enter Your Name</h1>
      </div>
      <div className="form">
        <form onSubmit={handleSubmit}>
          <input type='text' placeholder="Enter ur name.." className='' onChange={(e)=> setInputVal(e.target.value)} value={inputVal}/>
          <button type="submit">Predit Date</button>
        </form>
      </div>
     </div>
  );
}
