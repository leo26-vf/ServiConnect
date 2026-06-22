from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .models import Conversation, Message
from .serializers import ConversationSerializer, MessageSerializer

User = get_user_model()

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_conversations(request):
    conversations = Conversation.objects.filter(participants=request.user).order_by('-created_at')
    serializer = ConversationSerializer(conversations, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_conversation(request):
    receiver_username = request.data.get('receiver_username')
    service_id = request.data.get('service_id')

    try:
        receiver = User.objects.get(username=receiver_username)
    except User.DoesNotExist:
        return Response({'error': 'Utilisateur introuvable'}, status=404)

    if receiver == request.user:
        return Response({'error': 'Vous ne pouvez pas vous envoyer un message'}, status=400)

    existing = Conversation.objects.filter(participants=request.user).filter(participants=receiver)
    if service_id:
        existing = existing.filter(service_id=service_id)

    if existing.exists():
        conv = existing.first()
    else:
        conv = Conversation.objects.create()
        if service_id:
            conv.service_id = service_id
            conv.save()
        conv.participants.add(request.user, receiver)

    serializer = ConversationSerializer(conv, context={'request': request})
    return Response(serializer.data)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def conversation_messages(request, conv_id):
    try:
        conv = Conversation.objects.get(id=conv_id, participants=request.user)
    except Conversation.DoesNotExist:
        return Response({'error': 'Conversation introuvable'}, status=404)

    if request.method == 'GET':
        conv.messages.exclude(sender=request.user).update(is_read=True)
        messages = conv.messages.all()
        serializer = MessageSerializer(messages, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        content = request.data.get('content', '').strip()
        if not content:
            return Response({'error': 'Message vide'}, status=400)
        message = Message.objects.create(conversation=conv, sender=request.user, content=content)
        return Response(MessageSerializer(message).data, status=201)