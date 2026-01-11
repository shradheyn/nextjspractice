"use client";
import { useState, useEffect } from "react";

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
};

export default function UserClient() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchUsers() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError("Error fetching users");
                if (err instanceof Error) {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
    }, []);
    if (loading) return <p>Loading users...</p>;
    if (error) return <p>{error}</p>;
    return (
        <ul className="list-disc pl-5">
            {users.map((user) => (
                <li key={user.id} className="mb-2">
                    {user.name} ({user.username})
                </li>
            ))}
        </ul>
    );

}