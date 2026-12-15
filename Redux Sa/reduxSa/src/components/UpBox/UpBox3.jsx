import { useSelector } from "react-redux";

const UpBox3 = () => {
  const counter = useSelector();
  return (
    <>
      <h1>upbox3</h1>
      <p>counter : 0</p>
    </>
  );
};

export default UpBox3;
