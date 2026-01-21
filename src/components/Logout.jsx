import { useDispatch } from "react-redux";
import authService from "../services/auth.service";
import { logout } from "../store/authSlice";

function Logout() {
  const dispatch = useDispatch();

  const doLogout = () => {
    authService.logout().then(() => {
      dispatch(logout());
    });
  };
  return (
    <button
      className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
      onClick={doLogout}
    >
      Logout
    </button>
  );
}

export default Logout;
