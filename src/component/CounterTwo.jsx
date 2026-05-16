import React from "react";

let initialState = {
  once: 0,
  tense: 0,
  hundred: 0,
  thousand: 0,
};
const reducer = (state, action) => {
  switch (action.type) {
    case "incrementOnce":
      return { ...state, once: state.once + 1 };
    case "decrementOnce":
      return { ...state, once: state.once - 1 };
    case "incrementTense":
      return { ...state, tense: state.tense + 10 };
    case "decrementTense":
      return { ...state, tense: state.tense - 10 };
    case "incrementHundred":
      return { ...state, hundred: state.hundred + 100 };
    case "decrementHundred":
      return { ...state, hundred: state.hundred - 100 };
    case "incrementThousand":
      return { ...state, thousand: state.thousand + 1000 };
    case "decrementThousand":
      return { ...state, thousand: state.thousand - 1000 };
    case "reset":
      return initialState;
    default:
      return state;
  }
};

function CounterTwo() {
  const [count, dispatch] = React.useReducer(reducer, initialState);
  return (
    <div style={{display:"flex", flexDirection:"column", gap:"10px"}}>
      <h1>
        {count.once} - {count.tense} - {count.hundred} - {count.thousand}
      </h1>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => dispatch({ type: "incrementOnce" })}>
          Increment
        </button>
        <button onClick={() => dispatch({ type: "incrementTense" })}>
          Increment
        </button>
        <button
          onClick={() => dispatch({ type: "incrementHundred" })}
        >
          Increment
        </button>
        <button
          onClick={() => dispatch({ type: "incrementThousand" })}
        >
          Increment
        </button>
      </div>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => dispatch({ type: "decrementOnce" })}>
          Decrement
        </button>
        <button onClick={() => dispatch({ type: "decrementTense" })}>
          Decrement
        </button>
        <button
          onClick={() => dispatch({ type: "decrementHundred" })}
        >
          Decrement
        </button>
        <button
          onClick={() => dispatch({ type: "decrementThousand" })}
        >
          Decrement
        </button>
      </div>
      <div>
        <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
      </div>
    </div>
  );
}

export default CounterTwo;
