namespace TodoApi.Features.Todos.DTOs;

public record UpdateTodoDto(string Title, string Description, bool IsCompleted);
