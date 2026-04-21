using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EnglishQuizAPI.Models;
using EnglishQuizAPI.Data;

namespace EnglishQuizAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class QuizResultsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public QuizResultsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/QuizResults
        [HttpGet]
        public async Task<ActionResult<IEnumerable<QuizResult>>> GetQuizResults()
        {
            return await _context.QuizResults.ToListAsync();
        }

        // GET: api/QuizResults/5
        [HttpGet("{id}")]
        public async Task<ActionResult<QuizResult>> GetQuizResult(int id)
        {
            var quizResult = await _context.QuizResults.FindAsync(id);
            if (quizResult == null)
            {
                return NotFound();
            }
            return quizResult;
        }

        // POST: api/QuizResults
        [HttpPost]
        public async Task<ActionResult<QuizResult>> PostQuizResult(QuizResult quizResult)
        {
            quizResult.Date = DateTime.Now;
            _context.QuizResults.Add(quizResult);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetQuizResult), new { id = quizResult.Id }, quizResult);
        }

        // PUT: api/QuizResults/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutQuizResult(int id, QuizResult quizResult)
        {
            if (id != quizResult.Id)
            {
                return BadRequest();
            }
            _context.Entry(quizResult).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/QuizResults/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteQuizResult(int id)
        {
            var quizResult = await _context.QuizResults.FindAsync(id);
            if (quizResult == null)
            {
                return NotFound();
            }
            _context.QuizResults.Remove(quizResult);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}