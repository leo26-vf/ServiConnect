from django.urls import path
from . import views

urlpatterns = [
    path('conversations/', views.get_conversations, name='conversations'),
    path('conversations/start/', views.start_conversation, name='start_conversation'),
    path('conversations/<int:conv_id>/messages/', views.conversation_messages, name='conversation_messages'),
]