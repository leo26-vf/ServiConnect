from rest_framework import serializers
from .models import Service, Category

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'description']


class ServiceSerializer(serializers.ModelSerializer):
    owner_username = serializers.CharField(source='owner.username', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    owner_est_verifie = serializers.BooleanField(source='owner.est_verifie', read_only=True)

    class Meta:
        model = Service
        fields = ['id', 'title', 'description', 'price', 'category', 'category_name',
                  'owner', 'owner_username', 'owner_est_verifie', 'status', 'created_at']
        read_only_fields = ['owner', 'created_at']