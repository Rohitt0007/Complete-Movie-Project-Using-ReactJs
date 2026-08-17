import {useForm} from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(3, "Minimum 3 characters required"),

  email: z
    .string().email("invalid email"),

  password: z
    .string()
    .min(6, "Minimum 6 characters")
    .regex(/[A-Z]/, "At least one uppercase letter required"),
});

const Contact = () => {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const submitHandle = async () => {
    await new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 3000);
    });
  };

  return (
    <form onSubmit={handleSubmit(submitHandle)}>
      <h1>Contact</h1>
      <label htmlFor="name">Name</label>
      <input id="name" type="text" {...register("name")} />
      {errors.name && <p>{errors.name.message}</p>}

      <label htmlFor="email">Email</label>
      <input id="email" type="email" {...register("email")} />
      {errors.email && <p>{errors.email.message}</p>}

      <label htmlFor="password">Password</label>
      <input id="password" type="password" {...register("password")} />
      {errors.password && <p>{errors.password.message}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "sending" : "send"}
      </button>
    </form>
  );
}

export default Contact