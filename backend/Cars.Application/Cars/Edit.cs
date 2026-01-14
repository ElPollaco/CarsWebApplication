using Cars.Domain;
using Cars.Infrastructure;
using FluentValidation;
using MediatR;

namespace Cars.Application.Cars
{
    public class Edit
    {
        public class Command : IRequest<Result<Unit>>
        {
            public required Car Car { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<Unit>>
        {
            private readonly DataContext _context;
            public Handler(DataContext context)
            {
                _context = context;
            }
            public async Task<Result<Unit>> Handle(Command request, CancellationToken cancellationToken)
            {
                var car = await _context.Cars.FindAsync(request.Car.Id);

                if (car == null)
                    return null;

                car.Make = request.Car.Make ?? car.Make;
                car.Model = request.Car.Model ?? car.Model;
                car.Generation = request.Car.Generation ?? car.Generation;
                car.YearOfProduction = request.Car.YearOfProduction != 0 ? request.Car.YearOfProduction : car.YearOfProduction;
                car.DoorsNumber = request.Car.DoorsNumber != 0 ? request.Car.DoorsNumber : car.DoorsNumber;
                car.SeatsNumber = request.Car.SeatsNumber != 0 ? request.Car.SeatsNumber : car.SeatsNumber;
                car.EngineType = request.Car.EngineType ?? car.EngineType;
                car.EngineName = request.Car.EngineName ?? car.EngineName;
                car.EngineCapacity = request.Car.EngineCapacity != 0 ? request.Car.EngineCapacity : car.EngineCapacity;
                car.HorsePower = request.Car.HorsePower != 0 ? request.Car.HorsePower : car.HorsePower;
                car.Torque = request.Car.Torque != 0 ? request.Car.Torque : car.Torque;
                car.Acceleration0To100KmH = request.Car.Acceleration0To100KmH != 0 ? request.Car.Acceleration0To100KmH : car.Acceleration0To100KmH;
                car.TopSpeedKmH = request.Car.TopSpeedKmH != 0 ? request.Car.TopSpeedKmH : car.TopSpeedKmH;
                car.FuelConsumptionLPer100Km = request.Car.FuelConsumptionLPer100Km != 0 ? request.Car.FuelConsumptionLPer100Km : car.FuelConsumptionLPer100Km;
                car.FuelTankCapacityL = request.Car.FuelTankCapacityL != 0 ? request.Car.FuelTankCapacityL : car.FuelTankCapacityL;
                car.WeightKg = request.Car.WeightKg != 0 ? request.Car.WeightKg : car.WeightKg;
                car.Type = request.Car.Type;
                car.Fuel = request.Car.Fuel;
                car.Transmission = request.Car.Transmission;
                car.Drive = request.Car.Drive;

                var result = await _context.SaveChangesAsync() > 0;

                if (!result) return Result<Unit>.Failure("Failed to update car.");

                return Result<Unit>.Success(Unit.Value);
            }
        }

        public class CommandValidator : AbstractValidator<Command>
        {
            public CommandValidator()
            {
                RuleFor(x => x.Car).SetValidator(new CarValidator());
            }
        }
    }
}
