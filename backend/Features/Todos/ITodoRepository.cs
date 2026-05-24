using TodoApi.Features.Todos.Models;

namespace TodoApi.Features.Todos;

public interface ITodoRepository
{
    Task<IEnumerable<TodoItem>> GetAllAsync();
    Task<TodoItem?> GetByIdAsync(string id);
    Task CreateAsync(TodoItem item);
    Task UpdateAsync(TodoItem item);
    Task DeleteAsync(string id);
}
