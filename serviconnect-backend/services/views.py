from rest_framework import viewsets, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .models import Service, Category
from .serializers import ServiceSerializer, CategorySerializer
from accounts.serializers import UserSerializer

User = get_user_model()


class IsOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.owner == request.user


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


@api_view(['GET'])
@permission_classes([AllowAny])
def prestataire_profile(request, username):
    try:
        user = User.objects.get(username=username, role='prestataire')
    except User.DoesNotExist:
        return Response({'error': 'Prestataire introuvable'}, status=404)

    services = Service.objects.filter(owner=user, status='actif')
    return Response({
        'user': UserSerializer(user).data,
        'services': ServiceSerializer(services, many=True).data,
    })