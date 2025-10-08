from django.db import models
from videogame.models import VideoGame

# Create your models here.

class Review(models.Model):
    game = models.ForeignKey(VideoGame, on_delete=models.CASCADE, related_name="reviews")
    reviewer_name = models.CharField(max_length=100)
    score = models.PositiveSmallIntegerField()  # 0–100
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Review of {self.game.title} by {self.reviewer_name} - Score: {self.score}"
