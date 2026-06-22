from django.contrib.admin import AdminSite
from .dashboard import get_stats

class ServiConnectAdminSite(AdminSite):
    site_header = 'ServiConnect Admin'
    site_title = 'ServiConnect'
    index_title = 'Tableau de bord'

    def index(self, request, extra_context=None):
        extra_context = extra_context or {}
        extra_context['stats'] = get_stats()
        return super().index(request, extra_context=extra_context)
    