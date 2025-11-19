const API_URL = "https://jsonplaceholder.typicode.com/users";


export const getUsers = async () => {
const res = await fetch(API_URL);
if (!res.ok) throw new Error("Failed to fetch users");
return res.json();
};


export const createUser = async (data: any) => {
const res = await fetch(API_URL, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(data),
});
if (!res.ok) throw new Error("Failed to create user");
return res.json();
};


export const updateUser = async (id: number, data: any) => {
const res = await fetch(`${API_URL}/${id}`, {
method: "PUT",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(data),
});
if (!res.ok) throw new Error("Failed to update user");
return res.json();
};


export const deleteUser = async (id: number) => {
const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
if (!res.ok) throw new Error("Failed to delete user");
return true;
};