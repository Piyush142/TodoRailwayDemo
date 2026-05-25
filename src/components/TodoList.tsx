"use client";

import {
  closestCenter,
  DndContext,
  PointerSensor,
  type DragEndEvent,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

import { TodoItem } from "@/components/TodoItem";
import type { Todo } from "@/types/todo";

interface TodoListProps {
  todos: Todo[];
  recentlyAddedId: string | null;
  onReorder: (todos: Todo[]) => Promise<void>;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function TodoList({
  todos,
  recentlyAddedId,
  onReorder,
  onToggle,
  onDelete,
}: TodoListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);
  const sensors = useSensors(useSensor(PointerSensor));

  useGSAP(
    () => {
      if (hasAnimatedRef.current || !listRef.current) {
        return;
      }

      const items = listRef.current.querySelectorAll("[data-todo-item='true']");
      if (items.length > 0) {
        hasAnimatedRef.current = true;
        gsap.from(items, {
          opacity: 0,
          y: 12,
          stagger: 0.05,
          duration: 0.25,
        });
      }
    },
    { scope: listRef, dependencies: [todos.length] }
  );

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = todos.findIndex((todo) => todo.id === active.id);
    const newIndex = todos.findIndex((todo) => todo.id === over.id);
    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    await onReorder(arrayMove(todos, oldIndex, newIndex));
  }

  return (
    <div ref={listRef}>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={todos.map((todo) => todo.id)}
          strategy={verticalListSortingStrategy}
        >
          {todos.map((todo) => (
            <div key={todo.id} data-todo-item="true">
              <TodoItem
                todo={todo}
                isNew={recentlyAddedId === todo.id}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            </div>
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}
