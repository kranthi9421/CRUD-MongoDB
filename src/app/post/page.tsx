"use client";

import { useActionState } from "react";

type Errors = {
  name?: string;
  email?: string;
};

type FormState = {
  errors?: Errors;
  message?: string;
  name?: string;
  email?: string;
};

export default function Home() {
  const initialState: FormState = {
    errors: {},
  };

  const handleSub = (prevdata: FormState, data: FormData): FormState => {
    const name = data.get("name") as string;
    const email = data.get("email") as string;

    const errors: Errors = {};
    if (!name) {
      errors.name = "Name is required";
    }
    if (!email) {
      errors.email = "Email is required";
    }

    if (Object.keys(errors).length > 0) {
      return { ...prevdata, errors, message: "Failed to submit" };
    }

    return { message: "Woooo success", name, email, errors: {} };
  };

  const [data, action, isPending] = useActionState(handleSub, initialState);

  return (
    <div>
      <form action={action}>
        <label htmlFor="name">Name</label>
        <input defaultValue={data?.name} type="text" id="name" name="name" />
        {data?.errors?.name && (
          <p style={{ color: "red" }}>{data.errors.name}</p>
        )}

        <label htmlFor="email">Email</label>
        <input defaultValue={data?.email} type="text" id="email" name="email" />
        {data?.errors?.email && (
          <p style={{ color: "red" }}>{data.errors.email}</p>
        )}

        <button disabled={isPending}>
          {isPending ? "Submitting..." : "Submit"}
        </button>
      </form>

      {data?.message && <p>{data.message}</p>}
      {data?.name && <p>Name: {data.name}</p>}
      {data?.email && <p>Email: {data.email}</p>}
    </div>
  );
}
