using Cars.Domain;
using Cars.Application.Cars;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Cars.API.Controllers
{
    [AllowAnonymous]
    [ApiController]
    [Route("api/[controller]")] // endpoint always starts with api/

    public class BaseApiController : ControllerBase
    {
        private IMediator? _mediator;

        // if mediator is null, get it from the HttpContext request services
        protected IMediator Mediator => _mediator ??= HttpContext.RequestServices.GetService<IMediator>();
    }

    public class CarsController : BaseApiController
    {
        [HttpGet] // api/cars (get all cars)
        public async Task<IActionResult> GetCars()
        {
            var result = await Mediator.Send(new List.Query());
            return Ok(result);
        }

        [HttpGet("{id}")] // api/cars/{id} (get car by id)
        public async Task<IActionResult> GetCar(Guid id)
        {
            var result = await Mediator.Send(new Details.Query { Id = id });
           
            if(result == null || result.Value == null)
                return NotFound();

            if (result.IsSuccess)
                return Ok(result.Value);

            return BadRequest(result.Error);
        }

        [HttpPost] // api/cars (create new car)
        public async Task<IActionResult> CreateCar(Car car)
        {
            var result =  await Mediator.Send(new Add.Command { Car = car });

            if(result == null) return BadRequest();

            if (result.IsSuccess && result.Value != null)
                return CreatedAtAction(
                    nameof(GetCar),
                    new {  id = result.Value.Id },
                    result.Value
                    );

            return BadRequest(result.Error);
        }

        [HttpPut("{id}")] // api/cars/{id} (update existing car)
        public async Task<ActionResult<Car>> UpdateCar(Guid id, Car car)
        {
            car.Id = id;
            await Mediator.Send(new Edit.Command { Car = car });
            return Ok();
        }

        [HttpDelete("{id}")] // api/cars/{id} (delete car by id)
        public async Task<IActionResult> DeleteCar(Guid id)
        {
            var result = await Mediator.Send(new Delete.Command { Id = id });

            if (!result.IsSuccess)
            {
                if (result.Error == "Car not found.")
                    return NotFound(result.Error);

                return BadRequest(result.Error);
            }

            return NoContent();
        }
    }
}