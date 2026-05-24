import React from 'react';
import { DetailsList, DetailsListLayoutMode, SelectionMode, IconButton, Checkbox, Stack } from '@fluentui/react';
import type { IColumn } from '@fluentui/react';
import type { TodoDto } from './models/TodoModels';

export interface TodoListProps {
  todos: TodoDto[];
  onEdit: (todo: TodoDto) => void;
  onDelete: (todo: TodoDto) => void;
  onToggleComplete: (todo: TodoDto) => void;
}

export const TodoList: React.FC<TodoListProps> = ({ todos, onEdit, onDelete, onToggleComplete }) => {
  const columns: IColumn[] = [
    {
      key: 'complete',
      name: '',
      fieldName: 'isCompleted',
      minWidth: 30,
      maxWidth: 30,
      onRender: (item: TodoDto) => (
        <Checkbox checked={item.isCompleted} onChange={() => onToggleComplete(item)} />
      ),
    },
    {
      key: 'title',
      name: 'Title',
      fieldName: 'title',
      minWidth: 100,
      maxWidth: 200,
      isResizable: true,
      onRender: (item: TodoDto) => (
        <span style={{ textDecoration: item.isCompleted ? 'line-through' : 'none' }}>
          {item.title}
        </span>
      ),
    },
    {
      key: 'description',
      name: 'Description',
      fieldName: 'description',
      minWidth: 200,
      maxWidth: 400,
      isResizable: true,
    },
    {
      key: 'actions',
      name: 'Actions',
      fieldName: 'actions',
      minWidth: 100,
      maxWidth: 100,
      onRender: (item: TodoDto) => (
        <Stack horizontal>
          <IconButton iconProps={{ iconName: 'Edit' }} onClick={() => onEdit(item)} />
          <IconButton iconProps={{ iconName: 'Delete' }} onClick={() => onDelete(item)} />
        </Stack>
      ),
    },
  ];

  return (
    <DetailsList
      items={todos}
      columns={columns}
      setKey="set"
      layoutMode={DetailsListLayoutMode.justified}
      selectionMode={SelectionMode.none}
    />
  );
};
