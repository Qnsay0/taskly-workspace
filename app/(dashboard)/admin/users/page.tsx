import { getUsers } from "@/app/actions/user";

const Page = async () => {
  const users = await getUsers();
  return (
    <div className="flex flex-col gap-2">
      {users.map((user) => (
        <div className="flex flex-col" key={user.id}>
          <span>User id: {user.id}</span>
          <span>User email: {user.email}</span>
          <span>
            User createdDate:{" "}
            {user.createdAt.toLocaleDateString("pl-PL", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Page;
