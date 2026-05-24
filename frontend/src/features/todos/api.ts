import axios from 'axios';
import type { CreateTodoDto, TodoDto, UpdateTodoDto } from './models/TodoModels';

const API_BASE_URL = 'http://localhost:5015/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getTodos = async (): Promise<TodoDto[]> => {
  const response = await api.get<TodoDto[]>('/todos');
  return response.data;
};

export const createTodo = async (todo: CreateTodoDto): Promise<TodoDto> => {
  const response = await api.post<TodoDto>('/todos', todo);
  return response.data;
};

export const updateTodo = async (id: string, todo: UpdateTodoDto): Promise<TodoDto> => {
  const response = await api.put<TodoDto>(`/todos/${id}`, todo);
  return response.data;
};

export const deleteTodo = async (id: string): Promise<void> => {
  await api.delete(`/todos/${id}`);
};
