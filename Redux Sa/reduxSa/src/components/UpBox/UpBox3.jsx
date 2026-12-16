import { useDispatch, useSelector } from "react-redux";

const UpBox3 = () => {
  const counter = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <h1>upbox3</h1>
      <button>inc</button>
      <p>counter : {counter}</p>
    </>
  );
};

export default UpBox3;
