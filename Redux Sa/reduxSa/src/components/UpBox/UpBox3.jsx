import { useSelector } from "react-redux";

const UpBox3 = () => {
  const counter = useSelector((state) => state.counter.value);
  console.log(counter);
  return (
    <>
      <h1>upbox3</h1>
      <p>counter : {counter}</p>
    </>
  );
};

export default UpBox3;
