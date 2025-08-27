
import UserDetails from "./UserDetails";

export type User = {
  _id: string;
  name: string;
  email: string;
  age: number;
};



const page =  async() => {
   const res: Response = await fetch("http://localhost:3000/users/api", {cache:'no-store'});
   const users: User[] = await res.json();
   return (
    <div>
      <h1>User List</h1>
      <UserDetails users={users}/>
    </div>  
   )  
};

export default page;
