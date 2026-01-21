import { Container, Logo, Logout } from ".";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const isLoggedIn = useSelector((state) => state.status);
  console.log(isLoggedIn);

  const navList = [
    {
      path: "/",
      name: "Home",
      active: true,
    },
    {
      path: "/login",
      name: "Login",
      active: !isLoggedIn,
    },
    {
      path: "/sign-up",
      name: "Sign Up",
      active: !isLoggedIn,
    },
    {
      path: "/post",
      name: "Posts",
      active: isLoggedIn,
    },
    {
      path: "/add-post",
      name: "Add Post",
      active: isLoggedIn,
    },
  ];
  return (
    <header className="py-3 shadow bg-gray-500">
      <nav className="flex">
        <div className="mr-4">
          <Link to={"/"}>
            <Logo />
          </Link>
        </div>
        <ul className="flex ml-auto">
          {navList.map((i) =>
            i.active && i.name !== "Home" ? (
              <li key={i.name}>
                <Link
                  to={i.path}
                  className="inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
                >
                  {i.name}
                </Link>
              </li>
            ) : null,
          )}
          {isLoggedIn && (
            <li>
              <Logout />
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
