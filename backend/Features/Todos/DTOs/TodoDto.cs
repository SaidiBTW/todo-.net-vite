namespace TodoApi.Features.Todos.DTOs;

public record TodoDto(string Id, string Title, string Description, bool IsCompleted, DateTime CreatedAt);
