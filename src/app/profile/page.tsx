"use client";

import { UseAuth } from "../Useauth";



const page = () => {
  const { name } = UseAuth();
  return <div>Profile - {name}</div>;
};

export default page;
