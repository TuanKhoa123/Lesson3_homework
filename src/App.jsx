import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

  const data = [{
    name: 'Vi Tuan Khoa',
    class_name: 'Code Intensive',
    description: 'Tro thanh code master la uoc mo cua toi',
},
{
    name: 'Vi Tuan Khoa',
    class_name: 'Code Intensive',
    description: 'Tro thanh code master la uoc mo cua toi',
},
{
    name: 'Vi Tuan Khoa',
    class_name: 'Code Intensive',
    description: 'Tro thanh code master la uoc mo cua toi'
},
];
  function App() {
    return(
      <>
        {data.map((item) => {
          return <Card name={item.name} class_name={item.class_name} description={item.description} />;
        })}
      </>
    )
  }

export default App;
