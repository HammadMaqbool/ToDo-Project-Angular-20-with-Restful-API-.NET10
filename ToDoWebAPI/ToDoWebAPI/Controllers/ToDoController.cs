using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ToDoWebAPI.Data;
using ToDoWebAPI.Model;

namespace ToDoWebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class ToDoController : ControllerBase
    {
        public AppDbContext db { get; set; }
        public ToDoController(AppDbContext _db)
        {
            db = _db;
        }

        [HttpGet("GetToDoItems")]
        public IActionResult GetToDoItems()
        {
            var items = db.tbl_Item.ToList();
            return Ok(items);
        }

        [HttpPost("AddItems")]
        public IActionResult AddItem([FromBody] Item item)
        {
            if (item == null)
            {
                return BadRequest();
            }
            else
            {
                db.tbl_Item.Add(item);
                db.SaveChanges();
                return Created();
            }
        }

        [HttpDelete("DeleteItem/{Id}")]
        public IActionResult DeleteItem(int Id)
        {
            var item = db.tbl_Item.Find(Id);
            if (item == null)
            {
                return NotFound();
            }
            else
            {
                db.tbl_Item.Remove(item);
                db.SaveChanges();
                return NoContent();
            }
        }

        [HttpGet("GetItem/{Id}")]
        public IActionResult GetItem(int Id)
        {
            var item = db.tbl_Item.Find(Id);
            if (item == null)
            {
                return NotFound();
            }
            else
            {
                return Ok(item);
            }
        }

        [HttpPut("UpdateItem/{Id}")]
        public IActionResult UpdateItem(int Id, [FromForm] Item updatedItem)
        {
            var item = db.tbl_Item.Find(Id);
            if (item == null)
            {
                return NotFound();
            }
            else
            {
                item.Title = updatedItem.Title;
                item.Details = updatedItem.Details;
                item.isCompleted = updatedItem.isCompleted;
                db.SaveChanges();
                return NoContent();
            }
        }


    }
}
