"use client";

import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import gsap from "gsap";
import { GripVertical, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  isNew: boolean;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function TodoItem({ todo, isNew, onToggle, onDelete }: TodoItemProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const checkRef = useRef<HTMLDivElement>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  useEffect(() => {
    if (!isNew || !rowRef.current) {
      return;
    }

    gsap.fromTo(
      rowRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }
    );
  }, [isNew]);

  async function handleDelete() {
    if (!rowRef.current || isDeleting) {
      return;
    }

    setIsDeleting(true);
    const element = rowRef.current;

    try {
      await new Promise<void>((resolve) => {
        gsap.to(element, {
          opacity: 0,
          x: 20,
          height: 0,
          marginBottom: 0,
          paddingTop: 0,
          paddingBottom: 0,
          duration: 0.25,
          onComplete: resolve,
        });
      });
      await onDelete(todo.id);
    } catch {
      gsap.set(element, { clearProps: "all" });
      setIsDeleting(false);
    }
  }

  async function handleToggle() {
    if (isToggling || !checkRef.current) {
      return;
    }

    setIsToggling(true);
    await new Promise<void>((resolve) => {
      gsap.fromTo(
        checkRef.current,
        { scale: 1 },
        { scale: 1.18, yoyo: true, repeat: 1, duration: 0.12, onComplete: resolve }
      );
    });

    try {
      await onToggle(todo.id, !todo.completed);
    } finally {
      setIsToggling(false);
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn("touch-none", isDragging && "z-10")}
      {...attributes}
    >
      <div
        ref={rowRef}
        className={cn(
          "mb-2 flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-3 transition-shadow",
          isDragging && "shadow-xl"
        )}
      >
        <button
          type="button"
          className="cursor-grab rounded-sm p-1 text-zinc-400 hover:text-zinc-600 active:cursor-grabbing"
          aria-label={`Reorder ${todo.title}`}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <div ref={checkRef}>
          <Checkbox checked={todo.completed} onCheckedChange={handleToggle} />
        </div>

        <p
          className={cn(
            "flex-1 break-words text-sm text-zinc-700 transition-all",
            todo.completed && "text-zinc-400 line-through"
          )}
        >
          {todo.title}
        </p>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          disabled={isDeleting}
          aria-label={`Delete ${todo.title}`}
          className="text-zinc-500 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
