from django.contrib import admin
from .models import VideoGame, Developer, Publisher, Review

# Register your models here.
@admin.register(VideoGame)
class VideoGameAdmin(admin.ModelAdmin):
    list_display = ("title", "release_year", "genre", "platform")
    search_fields = ("title", "genre", "platform")
    list_filter = ("platform", "genre")

@admin.register(Developer)
class DeveloperAdmin(admin.ModelAdmin):
    list_display = ("name", "country", "game")
    list_filter = ("country",)

@admin.register(Publisher)
class PublisherAdmin(admin.ModelAdmin):
    list_display = ("name", "country", "game")
    list_filter = ("country",)

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("game", "reviewer_name", "score", "created_at")
    list_filter = ("score", "created_at")
    search_fields = ("reviewer_name", "comment")
