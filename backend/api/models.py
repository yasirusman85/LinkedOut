from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid

class User(AbstractUser):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    bio = models.TextField(blank=True, null=True, help_text="Venting about your job search")
    previous_company = models.CharField(max_length=255, blank=True, null=True)
    is_jobless = models.BooleanField(default=True)
    
    def __str__(self):
        return self.username

class Post(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name="posts")
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Optional image or media format support
    media_url = models.URLField(blank=True, null=True)

    def __str__(self):
        return f"{self.author.username} - {self.content[:30]}..."

class Connection(models.Model):
    from_user = models.ForeignKey(User, related_name="sent_connections", on_delete=models.CASCADE)
    to_user = models.ForeignKey(User, related_name="received_connections", on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('from_user', 'to_user')

    def __str__(self):
        return f"{self.from_user.username} connects {self.to_user.username}"
