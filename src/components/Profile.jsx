import { useContext } from "react";
import UserContext from "./context/UserContext";

function Profile() {
  const { user } = useContext(UserContext);
  //if no user is found return a message
  if (!user) return <h2>Not logged in</h2>;
  return (
    <div>
      <h1>Profile:{user.username}</h1>
    </div>
  );
}

export default Profile;
