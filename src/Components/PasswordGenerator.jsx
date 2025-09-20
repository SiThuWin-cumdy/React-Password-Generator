 import { useEffect, useState } from "react"; 

export default function PasswordGenerator ()  {

  

  const [Lenght, setLenght] = useState(6); 
  const [includeNumber, setIncludeNumber] = useState(false);
  const [includeSymbol, setIncludeSymbol] = useState(false);
  const [password, setPassword] = useState("");

  const handleGeneratePassword = () => {
    let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeNumber) {
      characters += "0123456789";
    }
    if (includeSymbol) {
      characters += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }
    let password = "";
    for (let i = 0; i < Lenght; i++) {
      let randomIndex = Math.floor(Math.random() * characters.length);
      password += characters.charAt(randomIndex);
    }
    setPassword(password);
  };

  const handleCopyPassword = () => {
    navigator.clipboard.writeText(password);
  alert("Password copied to clipboard! " + password);
  };

  useEffect(() => {
    handleGeneratePassword();
  }, [Lenght, includeNumber , includeSymbol]);
    return (
        <>
             <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md dark:bg-gray-900 dark:text-white transition-colors duration-300">
        <div className="flex  ">
          <input
            type="text"
            className="w-full min-w-80 p-2 border border-gray-300 rounded "
            placeholder="Generated Password"
            value={password}
            readOnly
          />
          <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-gray-600 cursor-pointer" onClick={() => {handleCopyPassword()}}>
           Copy
          </button>
        </div>
        <div className="flex items-center mb-4">
            <div className="flex   items-center mr-4">
            <input type="range" id="uppercase" className="mr-2" min="0" max="20" value={Lenght} onChange={(e) => setLenght(e.target.value)} />
            <label htmlFor="uppercase" className="text-gray-700">
              Lenght {Lenght}
            </label>
          </div>
          <div className="flex   items-center mr-4">
            <input type="checkbox" id="uppercase" className="mr-2" defaultChecked = {false} onChange={(e) => setIncludeNumber(e.target.checked)} />
            <label htmlFor="uppercase" className="text-gray-700">
                Number
            </label>
          </div>
            <div className="flex   items-center mr-4">
            <input type="checkbox" id="uppercase" className="mr-2" defaultChecked = {false}  onChange={(e) => setIncludeSymbol(e.target.checked)} />
            <label htmlFor="uppercase" className="text-gray-700">
                Special Character
            </label>
          </div>
        </div>
      </div>
        </>
    )
}

 
