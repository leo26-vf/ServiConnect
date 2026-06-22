from django.contrib import admin
from django.db.models import Count
from django.utils.html import format_html

def get_stats():
    from accounts.models import User
    from services.models import Service
    from messaging.models import Message

    total_users = User.objects.count()
    total_clients = User.objects.filter(role='client').count()
    total_prestataires = User.objects.filter(role='prestataire').count()
    total_verified = User.objects.filter(est_verifie=True).count()
    total_services = Service.objects.count()
    total_active_services = Service.objects.filter(status='actif').count()
    total_messages = Message.objects.count()
    pending_verification = User.objects.filter(
        role='prestataire',
        statut_verification='en_attente'
    ).exclude(document='').exclude(document=None).count()

    return {
        'total_users': total_users,
        'total_clients': total_clients,
        'total_prestataires': total_prestataires,
        'total_verified': total_verified,
        'total_services': total_services,
        'total_active_services': total_active_services,
        'total_messages': total_messages,
        'pending_verification': pending_verification,
    }