import { users } from "../route";
export async function GET(request: Request, { params }: { params: { id: string } }) {
    const {id} = await params;
    const user = users.find(u => u.id === parseInt(id));
    return Response.json(user || { message: "User not found" }, { status: user ? 200 : 404 });
}