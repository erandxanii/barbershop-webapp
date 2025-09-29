using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BarberAPI.Models
{
    public class Rezervimi
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int KlientId { get; set; }

        [ForeignKey("KlientId")]
        public Klienti? Klienti { get; set; }

        [Required]
        public int BerberId { get; set; }

        [ForeignKey("BerberId")]
        public Berberi? Berberi { get; set; }

        [Required]
        public DateTime DataRezervimit { get; set; }
    }
}
