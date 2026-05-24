using MediatR;
using TodoApi.Features.Todos.Models;

namespace TodoApi.Features.Todos.Handlers;

public class UpdateTodoHandler : IRequestHandler<UpdateTodoHandler.Request, UpdateTodoHandler.Response>
{
    public record Request(string Id, string Title, string Description, bool IsCompleted) : IRequest<Response>;
    public record Response(TodoItem? Todo);

    private readonly ITodoRepository _repository;

    public UpdateTodoHandler(ITodoRepository repository)
    {
        _repository = repository;
    }

    public async Task<Response> Handle(Request request, CancellationToken cancellationToken)
    {
        var todo = await _repository.GetByIdAsync(request.Id);
        if (todo == null) return new Response(null);

        todo.Title = request.Title;
        todo.Description = request.Description;
        todo.IsCompleted = request.IsCompleted;

        await _repository.UpdateAsync(todo);
        return new Response(todo);
    }
}
