import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { updateUser, getUsers } from "../services/userService";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const data = await getUsers();
    const user = data.find((u: any) => u.id == id);
    if (user) setForm(user);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await updateUser(Number(id), form);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="text"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <button type="submit">Update User</button>
      </form>
    </div>
  );
}
