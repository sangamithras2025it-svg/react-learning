
import React from 'react';
import { useForm, useWatch } from 'react-hook-form';

export default function Signup() {
  const { register, handleSubmit, control, formState: { errors } } = useForm();
  const onSubmit = registration;

  console.log(errors);

  const username = useWatch({ control, name: "username", defaultValue: "" });
  const password = useWatch({ control, name: "password", defaultValue: "" });
  const email = useWatch({ control, name: "email", defaultValue: "" });
  const role = useWatch({ control, name: "role", defaultValue: "" });

  //make post request in frontend
  async function registration() {
    try {
      let response = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password, email, role })
      });

      let finalresponse = await response.json();
      alert(finalresponse.msg);

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input type="text" placeholder="username" {...register("username", { required: true, maxLength: 80 })} />

      <p>{username}</p>
      {errors.username && <p>Username is required</p>}

      <input type="text" placeholder="Email" {...register("email", { required: true, pattern: /^\S+@\S+$/i })} />

      <input type="password" placeholder="Password" {...register("password", { required: true, minLength: 8 })} />

      <select {...register("role")}>
        <option value="seller">seller</option>
        <option value="buyer">buyer</option>
        <option value="admin">admin</option>
      </select>

      <input type="submit" />
    </form>
  );
}
