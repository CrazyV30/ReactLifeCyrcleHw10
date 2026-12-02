import { useState } from 'react'
import ProductInfo from './Comp/ProductInfo'
import TimeOnPage from './Comp/TimeOnPage'
import Color from './Comp/Color'
import Stopwatch from './Comp/Stopwatch'
import './App.css'

function App() {
  const [option, setOption] = useState("");
  const [color, setColor] = useState("gold");
  const [show, setShow] = useState(true);
  const array = [
    {name:"Laptop", description:"A portable computer"}, 
    {name:"Phone", description:"A mobile device"}, 
    {name:"Tablet", description:"A touch-screen computer"}, 
    {name:"Headphones", description:"Audio devices for listening to music"}];
  return (
    <>
      <h1>Task 1: Class Components</h1>
      <select onChange={(e) => setOption(e.target.value)}>
        {array.map((item, index) => (
            <option key={index} value={item.name}>{item.name}</option>
          ))}
      </select>
      {option && <ProductInfo name={option} description={array.find(item => item.name === option)?.description} />}
      <h1>Task 5: Class Components</h1>
      <TimeOnPage />
      <h1>Task 1: Functional Components</h1>
      <div>
        <button onClick={() => setColor("tomato")}>Red</button>
        <button onClick={() => setColor("seagreen")}>Green</button>
        <button onClick={() => setColor("dodgerblue")}>Blue</button>
        <button onClick={() => setColor("gold")}>Main color</button>
      </div>
      <Color color={color} />
      <h1>Task 2: Functional Components</h1>
      <button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
      {show && <Stopwatch />}

    </>
  )
}

export default App
