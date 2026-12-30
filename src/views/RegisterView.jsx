import { useState } from "react";
import authOperations from "../redux/auth/authOperations";
import authSelectors from "../redux/auth/authSelectors";
import { useDispatch, useSelector } from "react-redux";

export const RegisterView = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const error = useSelector(authSelectors.selectError);
  const dispatch = useDispatch();

  const handleChange = ({ target: { name, value } }) => {
    switch (name) {
      case "name":
        return setName(value);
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
    dispatch(authOperations.register({ name, email, password }));
    setEmail("");
    setPassword("");
  };
  return (
    <div>
      <h1>Login</h1>
      {error && (
        <>
          <p style={{ color: red }}>
            Sorry, something went wrong! Try again later
          </p>
          <p style={{ color: green }}>Happy New Year!</p>
        </>
      )}
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="">
          Name
          <input
            type="name"
            name="name"
            id="name"
            value={name}
            onChange={handleChange}
            placeholder="My name"
          />
        </label>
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
            placeholder="My password"
          />
        </label>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};
