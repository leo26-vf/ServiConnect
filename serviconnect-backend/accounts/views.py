from rest_framework import status
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from .serializers import RegisterSerializer, UserSerializer

User = get_user_model()


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'access': str(refresh.access_token),
            'refresh': str(refresh),
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):
    try:
        refresh_token = request.data['refresh']
        token = RefreshToken(refresh_token)
        token.blacklist()
        return Response({'message': 'Déconnexion réussie'})
    except Exception:
        return Response({'error': 'Token invalide'}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    serializer = UserSerializer(request.user)
    return Response(serializer.data)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_me(request):
    user = request.user
    serializer = UserSerializer(user, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
@parser_classes([MultiPartParser, FormParser])
def upload_document(request):
    user = request.user
    if user.role != 'prestataire':
        return Response({'error': 'Seulement les prestataires peuvent uploader un document.'}, status=403)

    document = request.FILES.get('document')
    if not document:
        return Response({'error': 'Aucun document fourni.'}, status=400)

    user.document = document
    user.statut_verification = 'en_attente'
    user.est_verifie = False
    user.save()

    return Response({
        'message': 'Document soumis avec succès. En attente de vérification.',
        'statut_verification': user.statut_verification,
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_liste_documents(request):
    if not request.user.is_admin_sc and not request.user.is_superuser:
        return Response({'error': 'Accès refusé'}, status=403)

    prestataires = User.objects.filter(
        role='prestataire'
    ).exclude(document='').exclude(document=None)

    data = []
    for p in prestataires:
        data.append({
            'id': p.id,
            'username': p.username,
            'email': p.email,
            'document': request.build_absolute_uri(p.document.url) if p.document else None,
            'est_verifie': p.est_verifie,
            'statut_verification': p.statut_verification,
        })
    return Response(data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_verifier_prestataire(request, user_id):
    if not request.user.is_admin_sc and not request.user.is_superuser:
        return Response({'error': 'Accès refusé'}, status=403)

    decision = request.data.get('decision')

    try:
        prestataire = User.objects.get(id=user_id, role='prestataire')
    except User.DoesNotExist:
        return Response({'error': 'Prestataire introuvable'}, status=404)

    if decision == 'approuver':
        prestataire.est_verifie = True
        prestataire.statut_verification = 'approuve'
        prestataire.save()
        return Response({'message': f'{prestataire.username} est maintenant vérifié ✅'})

    elif decision == 'refuser':
        prestataire.est_verifie = False
        prestataire.statut_verification = 'refuse'
        prestataire.save()
        return Response({'message': f'Document de {prestataire.username} refusé ❌'})

    return Response({'error': 'Decision invalide. Utilisez approuver ou refuser.'}, status=400)