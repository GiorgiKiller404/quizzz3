import { use, useState } from 'react';
//import './App.css';
import ToDoApp from './components/ToDoApp';

function App() {

  const [count, setCount] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [userInput, setuserInput] = useState("");

  const increaseCount = () => {
    setCount( (prev) => prev + 1);
  }

  return (
    <>
    <h2>{count}</h2>
    <button onClick={increaseCount}>inrease Count</button>

    {isShow && <div className='div-new'>{userInput}</div>}
    <button onClick={ () => setIsShow(!isShow) } className='btn-new'>show/hide</button>

    <div>
      <input 
      type="text" 
      placeholder='enter text' 
      onChange={ (e) => {
        setuserInput(e.target.value)
      }}

      />
    </div>
    <ToDoApp></ToDoApp>
    </>
  )
}

export default App