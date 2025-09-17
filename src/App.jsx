import styles from "./App.module.css";
import Display from "./components/Display.jsx";
import ButtonsContainer from "./components/ButtonsContainer.jsx";
import { useState } from "react";
function App() {
  const [calVal, setCalVal] = useState("");

  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      const result = eval(calVal);
      setCalVal(result);
    } else if (buttonText === "±") {
      setCalVal(-calVal);
    } else if (buttonText === "⌫") {
      setCalVal(calVal.slice(0, -1));
    } else {
      const newDisVal = calVal + buttonText;
      setCalVal(newDisVal);
    }
  };

  return (
    <div className={styles.calculator}>
      <Display dispalyvalue={calVal} />
      <ButtonsContainer onButtonClick={onButtonClick} />
    </div>
  );
}

export default App;
