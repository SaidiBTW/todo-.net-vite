import React, { useState, useEffect } from 'react';
import { Stack, PrimaryButton } from '@fluentui/react';
import type { IStackTokens } from '@fluentui/react';
import { PageHeader } from '../components/PageHeader/PageHeader';
import { EmptyState } from '../components/EmptyState/EmptyState';
import { ConfirmDialog } from '../components/ConfirmDialog/ConfirmDialog';
import { TodoList } from '../features/todos/TodoList';
import { TodoEditor } from '../features/todos/TodoEditor';
import type { TodoDto, CreateTodoDto, UpdateTodoDto } from '../features/todos/models/TodoModels';
import * as api from '../features/todos/api';

const stackTokens: IStackTokens = { childrenGap: 20 };

export const TodosPage: React.FC = () => {
  const [todos, setTodos] = useState<TodoDto[]>([]);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<TodoDto | undefined>();
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [deletingTodo, setDeletingTodo] = useState<TodoDto | undefined>();

  const loadTodos = async () => {
    try {
      const data = await api.getTodos();
      setTodos(data);
    } catch (error) {
      console.error('Failed to load todos', error);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleCreate = () => {
    setEditingTodo(undefined);
    setIsEditorOpen(true);
  };

  const handleEdit = (todo: TodoDto) => {
    setEditingTodo(todo);
    setIsEditorOpen(true);
  };

  const handleDeleteClick = (todo: TodoDto) => {
    setDeletingTodo(todo);
    setIsDeleteConfirmOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (deletingTodo) {
      try {
        await api.deleteTodo(deletingTodo.id);
        await loadTodos();
      } catch (error) {
        console.error('Failed to delete todo', error);
      }
    }
    setIsDeleteConfirmOpen(false);
  };

  const handleToggleComplete = async (todo: TodoDto) => {
    try {
      await api.updateTodo(todo.id, {
        title: todo.title,
        description: todo.description,
        isCompleted: !todo.isCompleted,
      });
      await loadTodos();
    } catch (error) {
      console.error('Failed to toggle complete', error);
    }
  };

  const handleSave = async (todo: CreateTodoDto | UpdateTodoDto) => {
    try {
      if (editingTodo) {
        await api.updateTodo(editingTodo.id, todo as UpdateTodoDto);
      } else {
        await api.createTodo(todo as CreateTodoDto);
      }
      await loadTodos();
      setIsEditorOpen(false);
    } catch (error) {
      console.error('Failed to save todo', error);
    }
  };

  return (
    <Stack tokens={stackTokens} styles={{ root: { padding: 20 } }}>
      <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
        <PageHeader title="Todo List" />
        <PrimaryButton iconProps={{ iconName: 'Add' }} onClick={handleCreate} text="New Todo" />
      </Stack>

      {todos.length === 0 ? (
        <EmptyState message="No todos yet. Click 'New Todo' to get started!" />
      ) : (
        <TodoList
          todos={todos}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          onToggleComplete={handleToggleComplete}
        />
      )}

      <TodoEditor
        isOpen={isEditorOpen}
        todo={editingTodo}
        onSave={handleSave}
        onCancel={() => setIsEditorOpen(false)}
      />

      <ConfirmDialog
        hidden={!isDeleteConfirmOpen}
        title="Delete Todo"
        subText={`Are you sure you want to delete "${deletingTodo?.title}"?`}
        onConfirm={handleDeleteConfirm}
        onDismiss={() => setIsDeleteConfirmOpen(false)}
      />
    </Stack>
  );
};
