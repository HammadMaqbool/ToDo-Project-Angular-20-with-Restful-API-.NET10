using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.Data;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using ToDoWebAPI.Data;
using ToDoWebAPI.Model;

namespace ToDoWebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext db;
        private readonly IConfiguration configuration;
        public AuthController(AppDbContext db, IConfiguration configuration)
        {
            this.db = db;
            this.configuration = configuration;
        }

        [HttpPost("/register-user")]
        public async Task<IActionResult> RegisterUserAsync([FromBody] User user)
        {
            await db.tbl_User.AddAsync(user);
            await db.SaveChangesAsync();
            return Ok("User Registered!");
        }


        [HttpPost("/login-user")]
        public async Task<IActionResult> LoginUserAsync([FromBody] User user)
        {
            var dbUser = db.tbl_User.FirstOrDefault(u => u.Username == user.Username && u.Password == user.Password);
            if (dbUser != null)
            {
                string Token = CreateToken(user);
                return Ok(Token);
            }
            return Unauthorized("Invalid Credentials!");
        }

        private string CreateToken(User user)
        {
            string ISSUER = configuration.GetValue<string>("AppSettings:ISSUER")!;
            string AUDIENCE = configuration.GetValue<string>("AppSettings:AUDIENCE")!;
            string SECRET_KEY = configuration.GetValue<string>("AppSettings:SECRET_KEY")!;
            DateTime EXPIRY = DateTime.UtcNow.AddDays(1);

            byte[] EnCodedKey = Encoding.UTF8.GetBytes(SECRET_KEY);
            

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.Name, user.Username)
            };

            var key = new SymmetricSecurityKey(EnCodedKey);
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: ISSUER,
                audience: AUDIENCE,
                claims: claims,
                expires: EXPIRY,
                signingCredentials: creds
            );

            string FinalToken = new JwtSecurityTokenHandler().WriteToken(token);

            return FinalToken;


        }
    }
}
