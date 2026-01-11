type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
};

export default async function UsersServer() {
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate delay
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    return (
        <ul className="list-disc pl-5">
            {users.map((user: User) => (
                <li key={user.id} className="mb-2">
                    {user.name} ({user.username})
                </li>
            ))}
        </ul>
    );
}