"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { AddTodoForm } from "@/components/AddTodoForm";
import { TodoList } from "@/components/TodoList";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Todo } from "@/types/todo";

gsap.registerPlugin(useGSAP);

async function parseTodoResponse(response: Response): Promise<Todo[]> {
  if (!response.ok) {
    throw new Error("Unable to fetch todos.");
  }

  const payload = (await response.json()) as { todos: Todo[] };
  return payload.todos;
}

export function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadTodos() {
      try {
        const response = await fetch("/api/todos", { method: "GET" });
        const fetchedTodos = await parseTodoResponse(response);
        if (mounted) {
          setTodos(fetchedTodos);
          setError(null);
        }
      } catch {
        if (mounted) {
          setError("Failed to load todos.");
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    void loadTodos();

    return () => {
      mounted = false;
    };
  }, []);

  async function addTodo(title: string) {
    const response = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    if (!response.ok) {
      setError("Unable to create todo.");
      return;
    }

    const payload = (await response.json()) as { todo: Todo };
    setTodos((current) => [...current, payload.todo]);
    setRecentlyAddedId(payload.todo.id);
    setError(null);

    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === payload.todo.id ? null : current));
    }, 300);
  }

  async function updateTodoCompletion(id: string, completed: boolean) {
    const previousTodos = todos;
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, completed } : todo))
    );

    const response = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });

    if (!response.ok) {
      setTodos(previousTodos);
      setError("Unable to update todo.");
      return;
    }

    setError(null);
  }

  async function deleteTodo(id: string) {
    const response = await fetch(`/api/todos/${id}`, { method: "DELETE" });

    if (!response.ok) {
      setError("Unable to delete todo.");
      return;
    }

    setTodos((current) => current.filter((todo) => todo.id !== id));
    setError(null);
  }

  async function reorderTodos(nextTodos: Todo[]) {
    const previousTodos = todos;

    setTodos(
      nextTodos.map((todo, index) => ({
        ...todo,
        position: index,
      }))
    );

    const response = await fetch("/api/todos/reorder", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ids: nextTodos.map((todo) => todo.id),
      }),
    });

    if (!response.ok) {
      setTodos(previousTodos);
      setError("Unable to reorder todos.");
      return;
    }

    setError(null);
  }

  return (
    <Card className="w-full max-w-xl">
      <CardHeader>
        <CardTitle>My Todo List</CardTitle>
        <CardDescription>
          Add tasks, mark them complete, reorder by drag and drop, and remove anything done.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <AddTodoForm onAdd={addTodo} />

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        {isLoading ? (
          <p className="text-sm text-zinc-500">Loading todos...</p>
        ) : todos.length === 0 ? (
          <p className="rounded-md border border-dashed border-zinc-200 p-6 text-center text-sm text-zinc-500">
            No tasks yet. Add one above to get started.
          </p>
        ) : (
          <TodoList
            todos={todos}
            recentlyAddedId={recentlyAddedId}
            onReorder={reorderTodos}
            onToggle={updateTodoCompletion}
            onDelete={deleteTodo}
          />
        )}
      </CardContent>
    </Card>
  );
}
