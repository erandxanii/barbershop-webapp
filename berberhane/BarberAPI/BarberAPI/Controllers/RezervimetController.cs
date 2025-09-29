using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BarberAPI.Data;
using BarberAPI.Models;

namespace BarberAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RezervimetController : ControllerBase
    {
        private readonly BarberDbContext _context;

        public RezervimetController(BarberDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Rezervimi>>> GetRezervimet()
        {
            return await _context.Rezervimet
                .Include(r => r.Klienti)
                .Include(r => r.Berberi)
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Rezervimi>> GetRezervimi(int id)
        {
            var rezervimi = await _context.Rezervimet
                .Include(r => r.Klienti)
                .Include(r => r.Berberi)
                .FirstOrDefaultAsync(r => r.Id == id);

            if (rezervimi == null)
                return NotFound();

            return rezervimi;
        }

        [HttpPost]
        public async Task<ActionResult<Rezervimi>> PostRezervimi(Rezervimi rezervimi)
        {
            _context.Rezervimet.Add(rezervimi);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetRezervimi), new { id = rezervimi.Id }, rezervimi);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutRezervimi(int id, Rezervimi rezervimi)
        {
            if (id != rezervimi.Id)
                return BadRequest();

            _context.Entry(rezervimi).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRezervimi(int id)
        {
            var rezervimi = await _context.Rezervimet.FindAsync(id);
            if (rezervimi == null)
                return NotFound();

            _context.Rezervimet.Remove(rezervimi);
            await _context.SaveChangesAsync();

            return NoContent();
        }
        [HttpGet("berber/{id}")]
        public async Task<ActionResult<IEnumerable<Rezervimi>>> GetRezervimetByBerberId(int id)
        {
            var rezervimet = await _context.Rezervimet
                .Include(r => r.Klienti)
                .Include(r => r.Berberi)
                .Where(r => r.BerberId == id)
                .ToListAsync();

            return Ok(rezervimet);
        }

    }
}
