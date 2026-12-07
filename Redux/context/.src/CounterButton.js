const CounterButtons = ({ increment, decrement }) => {
  return (
    <div className="buttons">
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};

export default CounterButtons;
