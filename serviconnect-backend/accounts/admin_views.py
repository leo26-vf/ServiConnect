from django.contrib.admin.views.decorators import staff_member_required
from django.shortcuts import render
from .dashboard import get_stats

@staff_member_required
def admin_dashboard(request):
    stats = get_stats()
    return render(request, 'admin/index.html', {'stats': stats})