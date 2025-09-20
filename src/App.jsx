import PasswordGenerator from "./Components/PasswordGenerator";
import Switch from "./Components/Switch";
import "./App.css";
import { ThemeProvider  } from "./Context/ThemeContext"; 

function App() {

  return (
    <ThemeProvider>
      <Switch />
      <PasswordGenerator />
    </ThemeProvider>
  );
}

export default App;
