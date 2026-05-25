import { getPrismaClient } from "@/lib/prisma";

export async function GET() {
  const prisma = getPrismaClient();
  const todos = await prisma.todo.findMany({
    orderBy: { position: "asc" },
  });

  return Response.json({ todos });
}

export async function POST(request: Request) {
  const prisma = getPrismaClient();
  const body = (await request.json()) as { title?: string };
  const title = body.title?.trim();

  if (!title) {
    return Response.json({ error: "Title is required." }, { status: 400 });
  }

  const highestPosition = await prisma.todo.findFirst({
    orderBy: { position: "desc" },
    select: { position: true },
  });

  const todo = await prisma.todo.create({
    data: {
      title,
      position: (highestPosition?.position ?? -1) + 1,
    },
  });

  return Response.json({ todo }, { status: 201 });
}
