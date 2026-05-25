import { getPrismaClient } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const prisma = getPrismaClient();
  const { id } = await params;
  const body = (await request.json()) as {
    title?: string;
    completed?: boolean;
  };

  const data: { title?: string; completed?: boolean } = {};

  if (typeof body.title === "string") {
    const title = body.title.trim();

    if (!title) {
      return Response.json({ error: "Title cannot be empty." }, { status: 400 });
    }

    data.title = title;
  }

  if (typeof body.completed === "boolean") {
    data.completed = body.completed;
  }

  if (Object.keys(data).length === 0) {
    return Response.json({ error: "No valid updates provided." }, { status: 400 });
  }

  const todo = await prisma.todo.update({
    where: { id },
    data,
  });

  return Response.json({ todo });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const prisma = getPrismaClient();
  const { id } = await params;

  await prisma.todo.delete({
    where: { id },
  });

  return new Response(null, { status: 204 });
}
