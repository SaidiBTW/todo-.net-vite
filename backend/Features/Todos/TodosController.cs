using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using TodoApi.Features.Todos.DTOs;
using TodoApi.Features.Todos.Handlers;

namespace TodoApi.Features.Todos;

[ApiController]
[Route("api/todos")]
public class TodosController : ControllerBase
{
    private readonly IMediator _mediator;
    private readonly IMapper _mapper;

    public TodosController(IMediator mediator, IMapper mapper)
    {
        _mediator = mediator;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TodoDto>>> GetAll()
    {
        var response = await _mediator.Send(new GetTodosHandler.Request());
        return Ok(_mapper.Map<IEnumerable<TodoDto>>(response.Todos));
    }

    [HttpPost]
    public async Task<ActionResult<TodoDto>> Create(CreateTodoDto createTodoDto)
    {
        var request = _mapper.Map<CreateTodoHandler.Request>(createTodoDto);
        var response = await _mediator.Send(request);
        return Ok(_mapper.Map<TodoDto>(response.Todo));
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<TodoDto>> Update(string id, UpdateTodoDto updateTodoDto)
    {
        var request = new UpdateTodoHandler.Request(id, updateTodoDto.Title, updateTodoDto.Description, updateTodoDto.IsCompleted);
        var response = await _mediator.Send(request);
        if (response.Todo == null) return NotFound();
        return Ok(_mapper.Map<TodoDto>(response.Todo));
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        await _mediator.Send(new DeleteTodoHandler.Request(id));
        return NoContent();
    }
}
