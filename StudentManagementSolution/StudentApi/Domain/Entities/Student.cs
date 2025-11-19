namespace StudentApi.Domain.Entities
{
    public class Student
    {
        public int Id { get; set; }           // Primary key
        public string Name { get; set; } = "";
        public int Age { get; set; }
        public string Email { get; set; } = "";
    }
}
