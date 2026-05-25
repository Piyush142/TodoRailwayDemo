import { TodoApp } from "@/components/TodoApp";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-50 to-white p-4">
      <TodoApp />
    </main>
  );
}
