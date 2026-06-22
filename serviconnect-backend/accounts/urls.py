from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('logout/', views.logout, name='logout'),
    path('me/', views.me, name='me'),
    path('me/update/', views.update_me, name='update_me'),
    path('me/upload-document/', views.upload_document, name='upload_document'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('admin/documents/', views.admin_liste_documents, name='admin_documents'),
    path('admin/verifier/<int:user_id>/', views.admin_verifier_prestataire, name='admin_verifier'),
]