import "./App.css";
import { CounterProvider } from "./Context/CounterContext";
import CounterButton from "./CounterButton";
import CounterDisplay from "./CounterDisplay";

function App() {
  return (
    <div>
      <CounterProvider>
        <div>
          <CounterDisplay />
          <CounterButton />
        </div>
      </CounterProvider>
    </div>
  );
}

export default App;
