import { useState } from "react";
import authOperations from "../redux/auth/authOperations";
import authSelectors from "../redux/auth/authSelectors";
import { useDispatch, useSelector } from "react-redux";

export const LoginView = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const error = useSelector(authSelectors.selectError);
  const dispatch = useDispatch();

  const handleChange = ({ target: { name, value } }) => {
    switch (name) {
      case "email":
        return setEmail(value);
      case "password":
        return setPassword(value);
      default:
        return;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(authOperations.login({ email, password }));
    setEmail("");
    setPassword("");
  };

  return (
    <div>
      <h1>Login</h1>
      {error && (
        <>
          <p style={{color: red}}>Sorry, something went wrong! Try again later</p>
          <p style={{color: green}}>Happy New Year!</p>
        </>
      )}
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="">
          Email
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={handleChange}
            placeholder="abc@foo.com"
          />
        </label>
        <label htmlFor="">
          Password
          <input
            type="password"
            name="password"
            id="password"
            value={password}
            onChange={handleChange}
          />
        </label>
        <button type="submit">Enter</button>
      </form>
    </div>
  );
};
