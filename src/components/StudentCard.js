import React from 'react'

function StudentCard({name,department,cgpa}) {
  return (
    <div>
      <h2>Name:{name}</h2>
      <h2>department:{department}</h2>
      <h2>cgpa:{cgpa}</h2>
      <h2>{cgpa>=8?'Excellent':'Need to improve'}</h2>
    </div>
  )
}

export default StudentCard
