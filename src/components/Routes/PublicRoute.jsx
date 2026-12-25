import { useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";
import authSelectors from "../../redux/auth/authSelectors";

export default function PublicRoute({
  children,
  redirectTo = "/toDos",
  restricted = false,
}) {
  const isLoggedIn = useSelector(authSelectors.selectIsLoggedIn);
  const location = useLocation();

  if (isLoggedIn && restricted) {
    const from = location.state?.from?.pathName ?? redirectTo
    return <Navigate to={from} />
  }

  return (
    children ?? <Outlet />
  )
}
