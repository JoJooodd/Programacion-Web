from django.db import models

# Create your models here.

class VideoGame(models.Model):
    title = models.CharField(max_length=100)
    release_year = models.PositiveIntegerField()
    genre = models.CharField(max_length=50)
    platform = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.title} ({self.release_year})"
    