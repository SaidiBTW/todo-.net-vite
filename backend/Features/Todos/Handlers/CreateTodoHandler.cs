using MediatR;
using TodoApi.Features.Todos.Models;

namespace TodoApi.Features.Todos.Handlers;

public class CreateTodoHandler : IRequestHandler<CreateTodoHandler.Request, CreateTodoHandler.Response>
{
    public record Request(string Title, string Description) : IRequest<Response>;
    public record Response(TodoItem Todo);

    private readonly ITodoRepository _repository;

    public CreateTodoHandler(ITodoRepository repository)
    {
        _repository = repository;
    }

    public async Task<Response> Handle(Request request, CancellationToken cancellationToken)
    {
        var todo = new TodoItem
        {
            Title = request.Title,
            Description = request.Description
        };

        await _repository.CreateAsync(todo);
        return new Response(todo);
    }
}
