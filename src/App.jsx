import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserContextProvider from "./components/context/UserContextProvider";
import Login from "./components/Login";
import Profile from "./components/Profile";
function App() {
  return (
    <UserContextProvider>
      <BrowserRouter>
        <div className="w-full max-w-full grid grid-cols-1">
          <h1 className="text-gray-700 font-semibold p-6 text-center "></h1>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </BrowserRouter>
    </UserContextProvider>
  );
}

export default App;
