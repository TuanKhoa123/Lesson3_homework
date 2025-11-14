import React from 'react'
import './style.css'

function Card(props) {
    console.log(props);
    console.log(props.name);
    
  return (
    <div className='card'>
        <p>Toi ten la: {props.name}</p>
        <p>Hoc lop: {props.class_name}</p>
        <p>Muc tieu: {props.description}</p>
    </div>
  )
}

export default Card