import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import authService from "./services/auth.service";
import { login, logout } from "./store/authSlice";
import { Footer, Header } from "./components/"

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService.getCurrentUser()
      .then(data => {
        if (data) {
          dispatch(login(data));
        } else {
          dispatch(logout());
        }
      })
      .finally(() => {
        setLoading(false)
      })
  })

  return !loading ? (
    <div>
      <Header />
      Welcome
      <Footer />
    </div>
  ) : (null)
}

export default App
