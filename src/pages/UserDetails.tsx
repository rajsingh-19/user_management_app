import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const data = await getUsers();
    const found = data.find((u: any) => u.id == id);
    setUser(found);
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>User Details</h2>
      <p>
        <b>Name:</b> {user.name}
      </p>
      <p>
        <b>Email:</b> {user.email}
      </p>
      <p>
        <b>Phone:</b> {user.phone}
      </p>
    </div>
  );
}
