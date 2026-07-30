from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import User, Post, Connection
from .serializers import UserSerializer, PostSerializer, ConnectionSerializer
from .authentication import generate_jwt
from django.contrib.auth import authenticate

class SignupView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        email = request.data.get('email', '')
        
        if not username or not password:
            return Response({'error': 'Username and password are required'}, status=status.HTTP_400_BAD_REQUEST)
            
        if User.objects.filter(username=username).exists():
            return Response({'error': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)
            
        user = User.objects.create_user(username=username, password=password, email=email)
        token = generate_jwt(user)
        return Response({'access_token': token, 'user': UserSerializer(user).data}, status=status.HTTP_201_CREATED)

class LoginView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        
        user = authenticate(username=username, password=password)
        if not user:
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
            
        token = generate_jwt(user)
        return Response({'access_token': token, 'user': UserSerializer(user).data})

class FeedView(APIView):
    def get(self, request):
        posts = Post.objects.all().order_by('-created_at')
        serializer = PostSerializer(posts, many=True)
        return Response(serializer.data)
        
    def post(self, request):
        content = request.data.get('content')
        if not content:
            return Response({'error': 'Content is required'}, status=status.HTTP_400_BAD_REQUEST)
            
        post = Post.objects.create(author=request.user, content=content)
        return Response(PostSerializer(post).data, status=status.HTTP_201_CREATED)

# Alias view for POST-only post creation
class PostCreateView(APIView):
    def post(self, request):
        content = request.data.get('content')
        post_type = request.data.get('post_type', 'text')
        media_url = request.data.get('media_url', '')
        if not content:
            return Response({'error': 'Content is required'}, status=status.HTTP_400_BAD_REQUEST)
        post = Post.objects.create(
            author=request.user,
            content=content,
            media_url=media_url or None
        )
        return Response(PostSerializer(post).data, status=status.HTTP_201_CREATED)
