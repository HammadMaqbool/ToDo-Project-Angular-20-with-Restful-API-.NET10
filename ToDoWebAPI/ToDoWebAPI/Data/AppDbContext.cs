using Microsoft.EntityFrameworkCore;
using ToDoWebAPI.Model;

namespace ToDoWebAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
            
        }

        public DbSet<Item> tbl_Item { get; set; }
        public DbSet<User> tbl_User { get; set; }
    }
}
