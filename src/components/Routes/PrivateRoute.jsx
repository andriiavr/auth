import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import authSelectors from "../../redux/auth/authSelectors";

export default function PrivateRoute({ children, redirectTo = "/login" }) {
  const isLoggedIn = useSelector(authSelectors.selectIsLoggedIn);
  const location = useLocation();
  if (!isLoggedIn) {
    return <Navigate to={redirectTo} state={{ from: location }} />;
  }

  return children ?? <Outlet />;
}
