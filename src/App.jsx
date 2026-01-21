import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import authService from "./services/auth.service";
import { login, logout } from "./store/authSlice";
import { Footer, Header } from "./components/";
import { Outlet } from "react-router-dom";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((data) => {
        if (data) {
          dispatch(login(data));
        } else {
          dispatch(logout());
        }
      })
      .finally(() => {
        setLoading(false);
      });
  });

  return !loading ? (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  ) : null;
}

export default App;
