using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BarberAPI.Data;
using BarberAPI.Models;

namespace BarberAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class KlientetController : ControllerBase
    {
        private readonly BarberDbContext _context;

        public KlientetController(BarberDbContext context)
        {
            _context = context;
        }

        // GET: api/Klientet
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Klienti>>> GetKlientet()
        {
            return await _context.Klientet.ToListAsync();
        }

        // GET: api/Klientet/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Klienti>> GetKlienti(int id)
        {
            var klienti = await _context.Klientet.FindAsync(id);

            if (klienti == null)
            {
                return NotFound();
            }

            return klienti;
        }

        // PUT: api/Klientet/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutKlienti(int id, Klienti klienti)
        {
            if (id != klienti.Id)
            {
                return BadRequest();
            }

            _context.Entry(klienti).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!KlientiExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Klientet
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Klienti>> PostKlienti(Klienti klienti)
        {
            _context.Klientet.Add(klienti);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetKlienti", new { id = klienti.Id }, klienti);
        }

        // DELETE: api/Klientet/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteKlienti(int id)
        {
            var klienti = await _context.Klientet.FindAsync(id);
            if (klienti == null)
            {
                return NotFound();
            }

            _context.Klientet.Remove(klienti);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool KlientiExists(int id)
        {
            return _context.Klientet.Any(e => e.Id == id);
        }
    }
}
