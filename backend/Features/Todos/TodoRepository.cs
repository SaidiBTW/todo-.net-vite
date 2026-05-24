using TodoApi.Features.Todos.Models;

namespace TodoApi.Features.Todos;

public class TodoRepository : ITodoRepository
{
    private static readonly List<TodoItem> _todos = new();

    public Task<IEnumerable<TodoItem>> GetAllAsync()
    {
        return Task.FromResult<IEnumerable<TodoItem>>(_todos);
    }

    public Task<TodoItem?> GetByIdAsync(string id)
    {
        return Task.FromResult(_todos.FirstOrDefault(t => t.Id == id));
    }

    public Task CreateAsync(TodoItem item)
    {
        _todos.Add(item);
        return Task.CompletedTask;
    }

    public Task UpdateAsync(TodoItem item)
    {
        var index = _todos.FindIndex(t => t.Id == item.Id);
        if (index != -1)
        {
            _todos[index] = item;
        }
        return Task.CompletedTask;
    }

    public Task DeleteAsync(string id)
    {
        _todos.RemoveAll(t => t.Id == id);
        return Task.CompletedTask;
    }
}
