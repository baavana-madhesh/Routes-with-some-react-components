import React from 'react'
import StudentCard from '../components/StudentCard'
function Clients() {
  return (
    <div className='clients'>
      <h1>Clients</h1>
      <StudentCard name="baavana" department="cse" cgpa={8.5}/>
    </div>
  )
}

export default Clients
