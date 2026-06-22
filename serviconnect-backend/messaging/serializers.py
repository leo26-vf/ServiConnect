from rest_framework import serializers
from .models import Conversation, Message
from django.contrib.auth import get_user_model

User = get_user_model()

class MessageSerializer(serializers.ModelSerializer):
    sender_username = serializers.CharField(source='sender.username', read_only=True)

    class Meta:
        model = Message
        fields = ['id', 'sender', 'sender_username', 'content', 'created_at', 'is_read']
        read_only_fields = ['sender', 'created_at']


class ConversationSerializer(serializers.ModelSerializer):
    participants_usernames = serializers.SerializerMethodField()
    last_message = serializers.SerializerMethodField()
    service_title = serializers.CharField(source='service.title', read_only=True)
    unread_count = serializers.SerializerMethodField()

    class Meta:
        model = Conversation
        fields = ['id', 'participants', 'participants_usernames', 'service', 'service_title', 'last_message', 'unread_count', 'created_at']

    def get_participants_usernames(self, obj):
        return [u.username for u in obj.participants.all()]

    def get_last_message(self, obj):
        last = obj.messages.last()
        if last:
            return {'content': last.content, 'sender': last.sender.username, 'created_at': str(last.created_at)}
        return None

    def get_unread_count(self, obj):
        user = self.context['request'].user
        return obj.messages.filter(is_read=False).exclude(sender=user).count()