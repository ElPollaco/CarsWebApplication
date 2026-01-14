using FluentValidation;
using Cars.Domain;

namespace Cars.Application
{
    public class CarValidator : AbstractValidator<Car>
    {
        public CarValidator() {
            RuleFor(x => x.Make).NotEmpty().WithMessage("Car manufacturer is required.");
            RuleFor(x => x.Model).NotEmpty().WithMessage("Car model is required.");
            RuleFor(x => x.Generation).NotEmpty().WithMessage("Car generation is required (if prototype or only one version made, type Prototype/I).");
            RuleFor(x => x.YearOfProduction).InclusiveBetween(1886, DateTime.Now.Year + 1).NotEmpty().WithMessage("Year of production of car must be between 1886 and " + DateTime.Now.Year + ".");
            RuleFor(x => x.DoorsNumber).InclusiveBetween(1, 7).NotEmpty().WithMessage("Doors number of a car must be between 1 and 7.");
            RuleFor(x => x.SeatsNumber).InclusiveBetween(1, 10).WithMessage("Seats number of a car must be between 1 and 10.");
            RuleFor(x => x.EngineType).NotEmpty().WithMessage("Car's engine type is required.");
            RuleFor(x => x.EngineName).NotEmpty().WithMessage("Car's engine name is required.");
            RuleFor(x => x.EngineCapacity).InclusiveBetween(1, 30000).NotEmpty().WithMessage("Car's engine capacity must be between 1cm (0.001l) and 30000cm (30l)");
            RuleFor(x => x.HorsePower).GreaterThan(0).NotEmpty().WithMessage("Car's horsepower must be greater than 0HP.");
            RuleFor(x => x.Torque).GreaterThan(0).NotEmpty().WithMessage("Car's torque must be greater than 0 Nm.");
            RuleFor(x => x.Acceleration0To100KmH).GreaterThan(0).NotEmpty().WithMessage("Car's acceleration to 100km/h must be at least 0 seconds.");
            RuleFor(x => x.TopSpeedKmH).InclusiveBetween(1, 600).NotEmpty().WithMessage("Car's top speed must be between 1km/h and 600km/h.");
            RuleFor(x => x.FuelConsumptionLPer100Km).GreaterThan(0).NotEmpty().WithMessage("Car's fuel consumption per kilometer must be greater than 0l.");
            RuleFor(x => x.FuelTankCapacityL).LessThan(200).NotEmpty().WithMessage("Car's fuel capacity must be less than 200l.");
            RuleFor(x => x.WeightKg).LessThan(5000).NotEmpty().WithMessage("Car's weight is must be less than 5000kg.");
            RuleFor(x => x.Type).NotEmpty().WithMessage("Car's body type is required.");
            RuleFor(x => x.Fuel).NotEmpty().WithMessage("Car's type of fuel is required.");
            RuleFor(x => x.Transmission).NotEmpty().WithMessage("Car's transmission type is required.");
            RuleFor(x => x.Drive).NotEmpty().WithMessage("Car's drivetrain is required.");
        }
    }
}
