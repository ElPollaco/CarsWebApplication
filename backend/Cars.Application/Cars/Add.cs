using Cars.Domain;
using Cars.Infrastructure;
using FluentValidation;
using MediatR;

namespace Cars.Application.Cars
{
    public class Add
    {
        public class Command : IRequest<Result<Car>>
        {
            public Car Car { get; set; } = default!;
            public Guid Id { get; set; }
            public string Make { get; set; }
            public string Model { get; set; }
            public string Generation { get; set; }
            public int YearOfProduction { get; set; }
            public int DoorsNumber { get; set; }
            public int SeatsNumber { get; set; }
            public string EngineType { get; set; }
            public string EngineName { get; set; }
            public double EngineCapacity { get; set; }
            public int HorsePower { get; set; }
            public double Torque { get; set; }
            public double Acceleration0To100KmH { get; set; }
            public double TopSpeedKmH { get; set; }
            public double FuelConsumptionLPer100Km { get; set; }
            public double FuelTankCapacityL { get; set; }
            public double WeightKg { get; set; }
            public CarType Type { get; set; }
            public FuelType Fuel { get; set; }
            public TransmissionType Transmission { get; set; }
            public Drivetrain Drive { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<Car>>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<Result<Car>> Handle(Command request, CancellationToken cancellationToken)
            {
                _context.Cars.Add(request.Car);

                var success = await _context.SaveChangesAsync(cancellationToken) > 0;

                if ((!success))
                    return Result<Car>.Failure("Nie udało się zapisać pojazdu do bazy danych.");

                return Result<Car>.Success(request.Car);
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
