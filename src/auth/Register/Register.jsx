import { Link } from "react-router";
import styles from "./register.module.css";
import { useState } from "react";
import useRegister from "../../customHooks/useRegister";

const Register = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setemail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userDetails = { firstName, lastName, email };

    try {
      const { name, message } = useRegister(userDetails);
      setMessage(message);
      localStorage.setItem("name", name);
    } catch (error) {
      setError("Registration failed");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className={styles.registerWrapper}>
        <div className={styles.labelinput}>
          <label htmlFor="firstName">FirstName</label>
          <input
            id="firstName"
            onChange={(e) => setFirstName(e.target.value)}
            className={styles.input}
            type="text"
            name=""
          />
        </div>

        <div className={styles.labelinput}>
          <label htmlFor="LastName">LastName</label>
          <input
            className={styles.input}
            onChange={(e) => setLastName(e.target.value)}
            type="text"
            name=""
            id=""
          />
        </div>

        <div className={styles.labelinput}>
          <label htmlFor="email">email</label>
          <input
            onChange={(e) => setemail(e.target.value)}
            className={styles.input}
            type="email"
            name=""
            id=""
          />
        </div>

        <div className={styles.labelinput}>
          <label htmlFor="Password">Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
            type="password"
            name=""
            id=""
          />
        </div>

        <div className={styles.labelinput}>
          <label htmlFor="confirm password">Confirm Password</label>
          <input className={styles.input} type="password" name="" id="" />
        </div>
        <button type="submit">Submit</button>
        {message ? alert(message) : ""}
      </form>
      <span>Have an Account</span>
      <Link to="/">Login</Link>
    </>
  );
};
export default Register;
