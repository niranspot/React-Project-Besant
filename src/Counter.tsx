import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

 function Counter() {
  const [count, setCount] = useState(0);

  function change(n:any) {
    if (count + n < 0) {
      setCount(0);
    } else {
      setCount(count + n);
    }
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100">
      <h1 className="display-1 fw-bold mb-4">{count}</h1>
      <div className="d-flex gap-3">
        <button className="btn btn-danger" onClick={() => change(-1)}>-1</button>
        <button className="btn btn-warning" onClick={() => change(-5)}>-5</button>
        <button className="btn btn-secondary" onClick={reset}>Reset</button>
        <button className="btn btn-success" onClick={() => change(5)}>+5</button>
        <button className="btn btn-primary" onClick={() => change(1)}>+1</button>
      </div>
    </div>
  );
}

export default Counter;