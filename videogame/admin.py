from django.contrib import admin
from .models import VideoGame, Developer, Publisher, Review

# Register your models here.

admin.site.register(VideoGame)
admin.site.register(Developer)
admin.site.register(Publisher)
admin.site.register(Review)