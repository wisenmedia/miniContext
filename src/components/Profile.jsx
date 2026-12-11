import { useContext, useEffect } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "./context/UserContext";
import { initDropdowns } from "flowbite";
import avatar from "../assets/avatar.jpg";

function Profile() {
  const { user, setUser } = useContext(UserContext);

  // Clearing the user also removes it from localStorage (see
  // UserContextProvider), and the check below then sends us to the login page.
  const handleLogout = () => setUser(null);

  // Runs after React has put the profile card on the page.
  // Re-runs when the user logs in, because the card (and its dropdown)
  // only exists once there is a user.
  useEffect(() => {
    if (user) initDropdowns();
  }, [user]);

  //if no user is logged in, send them back to the login page
  if (!user) return <Navigate to="/" replace />;
  return (
    // full-height wrapper that centers the card horizontally and vertically
    <div className="flex min-h-[80vh] items-center justify-center px-4">
    <div className="relative bg-neutral-primary-soft max-w-sm w-full p-8 border border-default rounded-xl shadow-lg">
      <button
        id="dropdownButton"
        data-dropdown-toggle="dropdown"
        className="absolute items-center inset-e-2 text-body hover:text-heading bg-neutral-primary-soft box-border border border-transparent hover:bg-neutral-tertiary focus:ring-4 focus:ring-neutral-tertiary rounded-base p-1.5 focus:outline-none"
        type="button"
      >
        <span className="sr-only">Open dropdown</span>
        <svg
          className="w-6 h-6"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="3"
            d="M6 12h.01m6 0h.01m5.99 0h.01"
          />
        </svg>
      </button>

      <div
        id="dropdown"
        className="z-10 bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-36 hidden"
      >
        <ul
          className="p-2 text-sm text-body font-medium"
          aria-labelledby="dropdownButton"
        >
          <li>
            <a
              href="#"
              className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md"
            >
              Edit
            </a>
          </li>
          <li>
            <a
              href="#"
              className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md"
            >
              Export Data
            </a>
          </li>
          <li>
            <a
              href="#"
              className="inline-flex items-center w-full p-2 text-fg-danger hover:bg-neutral-tertiary-medium rounded-md"
            >
              Delete
            </a>
          </li>
          <li className="mt-1 pt-1 border-t border-default-medium">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
      <div className="flex flex-col items-center">
        <img
          className="w-32 h-32 mb-6 rounded-full"
          src={avatar}
          alt={`${user.username} avatar`}
        />
        <h5 className="mb-0.5 text-xl font-semibold tracking-tight text-heading">
          {user.username}
        </h5>
        <span className="text-sm text-body">Visual Designer</span>
        <div className="flex mt-4 md:mt-6 gap-4">
          <button
            type="button"
            className="inline-flex items-center text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            <svg
              className="w-4 h-4 me-1.5 -ms-0.5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M16 12h4m-2 2v-4M4 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
            Follow me
          </button>
          <button
            type="button"
            className="inline-flex self-start w-auto text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            Message
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Profile;
