import React, { useState, useEffect } from 'react';
import { Panel, TextField, PrimaryButton, DefaultButton, Stack } from '@fluentui/react';
import type { IStackTokens } from '@fluentui/react';
import type { TodoDto, CreateTodoDto, UpdateTodoDto } from './models/TodoModels';

export interface TodoEditorProps {
  isOpen: boolean;
  todo?: TodoDto;
  onSave: (todo: CreateTodoDto | UpdateTodoDto) => void;
  onCancel: () => void;
}

const stackTokens: IStackTokens = { childrenGap: 20 };

export const TodoEditor: React.FC<TodoEditorProps> = ({ isOpen, todo, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [todo, isOpen]);

  const handleSave = () => {
    if (todo) {
      onSave({ title, description, isCompleted: todo.isCompleted } as UpdateTodoDto);
    } else {
      onSave({ title, description } as CreateTodoDto);
    }
  };

  return (
    <Panel
      headerText={todo ? 'Edit Todo' : 'New Todo'}
      isOpen={isOpen}
      onDismiss={onCancel}
      closeButtonAriaLabel="Close"
    >
      <Stack tokens={stackTokens}>
        <TextField label="Title" value={title} onChange={(_, val) => setTitle(val || '')} required />
        <TextField label="Description" value={description} onChange={(_, val) => setDescription(val || '')} multiline rows={3} />
        <Stack horizontal tokens={stackTokens}>
          <PrimaryButton onClick={handleSave} text="Save" />
          <DefaultButton onClick={onCancel} text="Cancel" />
        </Stack>
      </Stack>
    </Panel>
  );
};
