import { useDispatch, useSelector } from "react-redux";
import { counterSlice } from "../../store/counterSlice";

const UpBox3 = () => {
  const counter = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <h1>upbox3</h1>
      <button
        onClick={() => {
          dispatch(counterSlice.actions.inc());
        }}
      >
        inc
      </button>
      <button
        onClick={() => {
          dispatch(counterSlice.actions.dec());
        }}
      >
        dec
      </button>
      <p>counter : {counter}</p>
    </>
  );
};

export default UpBox3;
