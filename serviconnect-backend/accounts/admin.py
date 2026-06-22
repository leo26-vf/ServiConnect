from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ['username', 'email', 'role', 'est_verifie', 'statut_verification']
    list_filter = ['role', 'est_verifie', 'statut_verification']
    list_editable = ['est_verifie', 'statut_verification']
    fieldsets = UserAdmin.fieldsets + (
        ('Informations ServiConnect', {
            'fields': ('role', 'phone', 'bio', 'avatar', 'latitude', 'longitude', 'ville', 'document', 'est_verifie', 'statut_verification')
        }),
    )