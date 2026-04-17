import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const LoginPage = () => {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(form)
    });

    const data = await res.json();
    login(data.token);
  };

  return (
    <>
      <input placeholder="email" onChange={e=>setForm({...form,email:e.target.value})}/>
      <input placeholder="password" onChange={e=>setForm({...form,password:e.target.value})}/>
      <button onClick={handleLogin}>Login</button>
    </>
  );
};

export default LoginPage;