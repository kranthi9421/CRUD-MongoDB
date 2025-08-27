import type { User } from "../../users/page";
import Link from "next/link";

const Page = async ({ params }: { params: { id: string } }) => {
  const { id } = params;
  const res: Response = await fetch(`http://localhost:3000/users/api/${id}`);
  const user: User = await res.json();

  return (
    <div>
     
      <h1>Name: {user.name}</h1>
      <h1>Email: {user.email}</h1>
      <h1>Age: {user.age}</h1>

      <button>Update</button>
      <Link href={`/users`} key={id}>
        User List
      </Link>
    </div>
  );
};

export default Page;
