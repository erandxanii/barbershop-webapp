using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BarberAPI.Data;
using BarberAPI.Models;

namespace BarberAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BerberetController : ControllerBase
    {
        private readonly BarberDbContext _context;

        public BerberetController(BarberDbContext context)
        {
            _context = context;
        }

        // GET: api/Berberet
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Berberi>>> GetBerberet()
        {
            return await _context.Berberet.ToListAsync();
        }

        // GET: api/Berberet/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Berberi>> GetBerberi(int id)
        {
            var berberi = await _context.Berberet.FindAsync(id);

            if (berberi == null)
                return NotFound();

            return berberi;
        }

        // POST: api/Berberet
        [HttpPost]
        public async Task<ActionResult<Berberi>> PostBerberi(Berberi berberi)
        {
            // Validime bazike
            if (string.IsNullOrWhiteSpace(berberi.Emri) || string.IsNullOrWhiteSpace(berberi.Password) || string.IsNullOrWhiteSpace(berberi.Specializimi))
                return BadRequest("Të gjitha fushat janë të detyrueshme.");

            // Kontrollo nëse emri ekziston
            var ekziston = await _context.Berberet
                .AnyAsync(b => b.Emri.ToLower() == berberi.Emri.ToLower());

            if (ekziston)
                return BadRequest("Berberi me këtë emër ekziston tashmë.");

            _context.Berberet.Add(berberi);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetBerberi), new { id = berberi.Id }, berberi);
        }

        // POST: api/Berberet/login
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] BerberiLoginRequest loginRequest)
        {
            if (string.IsNullOrWhiteSpace(loginRequest.Emri) || string.IsNullOrWhiteSpace(loginRequest.Password))
                return BadRequest("Të dhënat janë të paplota.");

            var berberi = await _context.Berberet
                .FirstOrDefaultAsync(b => b.Emri == loginRequest.Emri && b.Password == loginRequest.Password);

            if (berberi == null)
                return Unauthorized("Kredencialet janë të pasakta.");

            return Ok(berberi);
        }

        // PUT: api/Berberet/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutBerberi(int id, Berberi berberi)
        {
            if (id != berberi.Id)
                return BadRequest("ID mismatch");

            _context.Entry(berberi).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Berberet.Any(e => e.Id == id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        // DELETE: api/Berberet/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBerberi(int id)
        {
            var berberi = await _context.Berberet.FindAsync(id);
            if (berberi == null)
                return NotFound();

            _context.Berberet.Remove(berberi);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
