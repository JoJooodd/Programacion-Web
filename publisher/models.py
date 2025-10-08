from django.db import models
from videogame.models import VideoGame

# Create your models here.

class Publisher(models.Model):
    game = models.ForeignKey(VideoGame, on_delete=models.CASCADE, related_name="publishers")
    name = models.CharField(max_length=100)
    country = models.CharField(max_length=60, blank=True)

    def __str__(self):
        return f"{self.name} -> {self.game.title}"
