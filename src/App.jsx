import "./App.css";
import UserContextProvider from "./components/context/UserContextProvider";
import Login from "./components/Login";
import Profile from "./components/Profile";
function App() {
  return (
    <UserContextProvider>
      <div>
        <h1 className="bg-green-400">React Context</h1>
        <Login />
        <Profile />
      </div>
    </UserContextProvider>
  );
}

export default App;
