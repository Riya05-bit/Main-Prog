import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment,decrement } from './features/Counter/CounterSlice';
function App() {
  const Count=useSelector((state)=>state.counter.value);
  // const Count = useSelector((state) => {
  //   console.log(state);
  //   return state.counter?.value;
  // });
  
  const dispatch=useDispatch();
  const incrementBtn=()=>{
    dispatch(increment());
  }
  const decrementBtn=()=>{
    dispatch(decrement());
  }
  return (
    <>
    <button onClick={incrementBtn}>+</button>
    <p>{Count}</p>
    <button onClick={decrementBtn}>-</button>
        </>
  )
}

export default App
