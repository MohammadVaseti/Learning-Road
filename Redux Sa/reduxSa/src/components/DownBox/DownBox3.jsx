import { useDispatch, useSelector } from "react-redux";

const DownBox3 = () => {
  const counter = useSelector((state) => state.counter.value);
  return (
    <>
      <h1>downbox3</h1>

      <p>counter : {counter}</p>
    </>
  );
};

export default DownBox3;
