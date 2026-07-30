from django.db.models import Q
from .models import User, Post, Connection


class UserRepository:
    def get_by_id(self, user_id):
        return User.objects.get(id=user_id)

    def get_by_username(self, username):
        return User.objects.get(username=username)

    def get_by_email(self, email):
        return User.objects.get(email=email)

    def search(self, query):
        return User.objects.filter(
            Q(username__icontains=query) |
            Q(bio__icontains=query) |
            Q(skills__icontains=query) |
            Q(location__icontains=query)
        )

    def all_except(self, user_id):
        return User.objects.exclude(id=user_id)


class PostRepository:
    def get_by_id(self, post_id):
        return Post.objects.get(id=post_id)

    def get_feed(self, user):
        connections = Connection.objects.filter(
            Q(from_user=user, status=Connection.ACCEPTED) |
            Q(to_user=user, status=Connection.ACCEPTED)
        )
        connected_users = set()
        for c in connections:
            connected_users.add(c.from_user_id)
            connected_users.add(c.to_user_id)
        connected_users.discard(user.id)
        return Post.objects.filter(author_id__in=connected_users).select_related('author')

    def get_user_posts(self, user):
        return Post.objects.filter(author=user).select_related('author')

    def create(self, author, data):
        return Post.objects.create(author=author, **data)


class ConnectionRepository:
    def get_pending(self, user):
        return Connection.objects.filter(
            to_user=user, status=Connection.PENDING
        ).select_related('from_user')

    def get_sent(self, user):
        return Connection.objects.filter(
            from_user=user
        ).select_related('to_user')

    def get_connections(self, user):
        return Connection.objects.filter(
            Q(from_user=user, status=Connection.ACCEPTED) |
            Q(to_user=user, status=Connection.ACCEPTED)
        ).select_related('from_user', 'to_user')

    def create_request(self, from_user, to_user):
        return Connection.objects.create(
            from_user=from_user, to_user=to_user, status=Connection.PENDING
        )

    def accept(self, connection):
        connection.status = Connection.ACCEPTED
        connection.save()
        return connection

    def reject(self, connection):
        connection.status = Connection.REJECTED
        connection.save()
        return connection

    def get_connection(self, from_user, to_user):
        return Connection.objects.get(
            Q(from_user=from_user, to_user=to_user) |
            Q(from_user=to_user, to_user=from_user)
        )
