using Microsoft.EntityFrameworkCore;
using EnglishQuizAPI.Models;

namespace EnglishQuizAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<QuizResult> QuizResults { get; set; }
        public DbSet<Question> Questions { get; set; }
    }
}