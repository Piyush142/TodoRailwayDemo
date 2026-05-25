import { getPrismaClient } from "@/lib/prisma";

export async function PUT(request: Request) {
  const prisma = getPrismaClient();
  const body = (await request.json()) as { ids?: string[] };
  const ids = body.ids;

  if (!Array.isArray(ids) || ids.length === 0) {
    return Response.json({ error: "ids must be a non-empty array." }, { status: 400 });
  }

  await prisma.$transaction(
    ids.map((id, index) =>
      prisma.todo.update({
        where: { id },
        data: { position: index },
      })
    )
  );

  return Response.json({ ok: true });
}
