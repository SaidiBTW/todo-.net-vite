using AutoMapper;
using TodoApi.Features.Todos.DTOs;
using TodoApi.Features.Todos.Handlers;
using TodoApi.Features.Todos.Models;

namespace TodoApi.Features.Todos;

public class TodoMappingProfile : Profile
{
    public TodoMappingProfile()
    {
        CreateMap<TodoItem, TodoDto>();
        CreateMap<CreateTodoDto, CreateTodoHandler.Request>();
    }
}
