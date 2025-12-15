import { useState } from "react";
import { Link } from "react-router";
import { useLoginMutation } from "../../apis/loginApi";
import { useNavigate } from "react-router";

const Login = () => {
  const [login, { data, isError, isSuccessful }] = useLoginMutation();

  const userLoginData = {
    username: "",
    password: "",
  };
  const [formData, setFormData] = useState(userLoginData);
  const navigate = useNavigate();

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await login(formData).unwrap();
      console.log(response);
      navigate("/Products");
    } catch (error) {
      alert("Invalid Credtials");
      console.log(error);
    }
  };

  return (
    <>
      <form onSubmit={submitHandler}>
        <div>
          <label htmlFor="username">username</label>
          <input onChange={handleOnChange} type="text" name="username" />
        </div>

        <div>
          <label htmlFor="password">password</label>
          <input onChange={handleOnChange} type="password" name="password" />
        </div>
        <button type="submit">Login</button>
      </form>
      <span>Don't Have an account</span>
      <Link to="/register">SignUp</Link>
    </>
  );
};

export default Login;
