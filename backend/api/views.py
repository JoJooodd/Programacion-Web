import uuid
import redis
import os
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

r = redis.Redis(
    host=os.getenv("REDIS_HOST", "localhost"),
    port=6379,
    db=0,
    decode_responses=True
)

@api_view(["POST"])
def hide_secret(request):
    secret = request.data.get("secret")
    if not secret:
        return Response({"error": "No secret provided"}, status=status.HTTP_400_BAD_REQUEST)

    key = str(uuid.uuid4())
    r.set(key, secret)
    return Response({"key": key})

@api_view(["POST"])
def reveal_secret(request):
    key = request.data.get("key")
    secret = r.get(key)

    if not secret:
        return Response({"error": "Secret not found or already revealed"}, status=status.HTTP_404_NOT_FOUND)

    r.delete(key)
    return Response({"secret": secret})
