"use client";
import type { User } from "./page";
import React, { startTransition, useOptimistic, useState } from "react";

export default function Page({ users: initialUsers }: { users: User[] }) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [form, setForm] = useState({ name: "", email: "", age: "" });

  // optimistic state for deletion
  const [opUser, setOpUser] = useOptimistic(users, (currentUser, userId) => {
    return currentUser.filter((user) => user._id !== userId);
  });

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:3000/users/api");
    const data: User[] = await res.json();
    setUsers(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, age } = form;
    let data = { name, email, age: Number(age) };

    await fetch("http://localhost:3000/users/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setForm({ name: "", email: "", age: "" });
    // optional: do an immediate refresh for add,
    // or also delay like delete if you want smoother feel
    fetchUsers();
  };

  const deleteUser = async (id: string) => {
     await fetch(`http://localhost:3000/users/api/${id}`, {
      method: "DELETE",
    });
    fetchUsers()
};

  const removeUser = async (id: string) => {
    // optimistic removal
    startTransition(() => {
      setOpUser(id);
    });

    await deleteUser(id);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <button type="submit">Add User</button>
      </form>

      {opUser.map((user) => (
        <div key={user._id}>
          <h1>Name: {user.name}</h1>
          <p>Email: {user.email}</p>
          <h1>Age: {user.age}</h1>
          <button onClick={() => removeUser(user._id)}>❌ Delete</button>
        </div>
      ))}
    </div>
  );
}
