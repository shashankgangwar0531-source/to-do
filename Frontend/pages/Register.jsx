import { useState } from "react";

const Register = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const register = async () => {
    await fetch("/api/auth/register", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(form)
    });
  };

  return (
    <>
      <input onChange={e=>setForm({...form,email:e.target.value})}/>
      <input onChange={e=>setForm({...form,password:e.target.value})}/>
      <button onClick={register}>Register</button>
    </>
  );
};

export default Register;