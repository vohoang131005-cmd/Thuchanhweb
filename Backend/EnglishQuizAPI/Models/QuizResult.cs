namespace EnglishQuizAPI.Models
{
    public class QuizResult
    {
        public int Id { get; set; }
        public DateTime Date { get; set; }
        public string Level { get; set; } = string.Empty;
        public string Topic { get; set; } = string.Empty;
        public int Score { get; set; }
        public int Total { get; set; }
        public int TimeSpent { get; set; }
        public string UserId { get; set; } = string.Empty;
    }
}