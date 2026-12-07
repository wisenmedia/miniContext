import { useState, useContext } from "react";
import UserContext from "./context/UserContext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    //prevent refresh
    e.preventDefault();
    setUser({ username, password });
  };
  return (
    <div className="text-center w-full ">
      <h2 className="font-black p-2.5">Login</h2>

      <div className=" mt-10 bg-gray-500 p-10 border-r-2 flex ">
        <div className="m-auto">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username..."
            className=" bg-gray-100 rounded-md"
          />
        </div>
        {""}
        <div className="m-auto">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password..."
            className=" bg-gray-100 rounded-md"
          />
        </div>
        <button
          className="bg-gray-800 text-white p-2 rounded-sm font-semibold"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default Login;
