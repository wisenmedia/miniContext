import "./App.css";
import UserContextProvider from "./components/context/UserContextProvider";
import Login from "./components/Login";
import Profile from "./components/Profile";
function App() {
  return (
    <UserContextProvider>
      <div className="w-full max-w-full grid grid-cols-1">
        <h1 className="text-gray-700 font-semibold p-6 text-center ">
          React Context
        </h1>
        <Login />
        <Profile />
      </div>
    </UserContextProvider>
  );
}

export default App;
