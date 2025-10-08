from django.db import models

# Create your models here.

class VideoGame(models.Model):
    title = models.CharField(max_length=100)
    release_year = models.PositiveIntegerField()
    genre = models.CharField(max_length=50)
    platform = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.title} ({self.release_year})"

class Developer(models.Model):
    game = models.ForeignKey(VideoGame, on_delete=models.CASCADE, related_name="developers")
    name = models.CharField(max_length=100)
    country = models.CharField(max_length=60, blank=True)

    def __str__(self):
        return f"{self.name} -> {self.game.title}"

class Publisher(models.Model):
    game = models.ForeignKey(VideoGame, on_delete=models.CASCADE, related_name="publishers")
    name = models.CharField(max_length=100)
    country = models.CharField(max_length=60, blank=True)

    def __str__(self):
        return f"{self.name} -> {self.game.title}"


