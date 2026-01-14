using Cars.Infrastructure;
using Cars.Domain;
using Microsoft.AspNetCore.Identity;

namespace Cars.Application
{
    public class Seed
    {
        public static async Task SeedData(DataContext context, UserManager<AppUser> userManager)
        {
            if (!context.Cars.Any())
            {
                var cars = new List<Car>
                {
                    new Car
                    {
                        Id = Guid.Parse("11111111-1111-1111-1111-111111111111"),
                        Make = "Toyota",
                        Model = "Camry",
                        YearOfProduction = 2020
                    },
                    new Car
                    {
                        Id = Guid.Parse("11111111-1111-1111-1111-111111111112"),
                        Make = "Honda",
                        Model = "Civic",
                        YearOfProduction = 2008
                    },
                    new Car
                    {
                        Id = Guid.Parse("11111111-1111-1111-1111-111111111113"),
                        Make = "Ford",
                        Model = "Mustang",
                        YearOfProduction = 2015
                    }
                };
                context.Cars.AddRange(cars);
                await context.SaveChangesAsync();
            }

            if (!userManager.Users.Any())
            {
                var users = new List<AppUser>
                {
                    new AppUser
                    {
                        UserName = "johndoe",
                        DisplayName = "John Doe",
                        Email = "johndoe@test.com",
                        Bio = "Car lover and enthusiast."
                    },
                    new AppUser
                    {
                        UserName = "janedoe",
                        DisplayName = "Jane Doe",
                        Email = "janedoe@test.com",
                        Bio = "Car lover and enthusiast."
                    },
                    new AppUser
                    {
                        UserName = "adminuser",
                        DisplayName = "Admin User",
                        Email = "adminuser@test.com",
                        Bio = "Car lover and enthusiast."
                    },
                    new AppUser
                    {
                        UserName = "carenthusiast",
                        DisplayName = "Car Enthusiast",
                        Email = "carenthusiast@test.com",
                        Bio = "Car lover and enthusiast."
                    }
                };

                foreach (var user in users)
                {
                    await userManager.CreateAsync(user, "Pa$$w0rd");
                }
            }
        }
    }
}
