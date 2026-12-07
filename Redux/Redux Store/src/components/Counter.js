import { useDispatch, useSelector } from "react-redux";
import store from "../store/store";
import { addCount, decrement, increment } from "../store/counterSlice1";
import { useState } from "react";

const Counter = () => {
  const { count } = useSelector((state) => state.counter);
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState(0);

  const handleClick = () => {
    const number = parseInt(inputValue);
    if (!isNaN(number)) {
      dispatch(addCount(number));
    }
    setInputValue(0);
  };

  return (
    <>
      <button onClick={() => dispatch(increment())}>+</button>
      {count}
      <button onClick={() => dispatch(decrement())}>-</button>

      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleClick}>Add Count</button>
    </>
  );
};

export default Counter;
