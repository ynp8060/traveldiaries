from django.contrib.auth import authenticate
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.generics import ListAPIView, ListCreateAPIView, RetrieveAPIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken


from hello.serializers import ContactSerializer
from .models import Destination, Service, Feedback
from .serializers import (
    DestinationSerializer,
    DestinationDetailSerializer,
    ServiceSerializer,
    SignupSerializer,
    FeedbackSerializer,
)

# Static Hero metadata for index page
HERO = {
    "image": "https://picsum.photos/seed/picsum/1700/600",
    "heading": "Welcome to Travel Diaries",
    "subheading": "Your Journey Begins Here",
}


# ==========================================
# Class-Based Views (Database Models)
# ==========================================

class DestinationListCreateView(ListCreateAPIView):
    """
    Handles GET (list all destinations) and POST (create a new destination).
    """
    queryset = Destination.objects.all()
    serializer_class = DestinationSerializer
    permission_classes = [AllowAny]


class DestinationDetailView(RetrieveAPIView):
    """
    Full details for one destination (Learn More page).
    Only logged-in users (valid JWT access token) can read it.
    """
    queryset = Destination.objects.all()
    serializer_class = DestinationDetailSerializer
    permission_classes = [IsAuthenticated]


class ServiceListView(ListAPIView):
    """
    Handles GET (list all active services, ordered by `order`).
    Add or edit services from the Django admin.
    """
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]


# ==========================================
# Helper Functions & Function-Based Views
# ==========================================

def get_tokens(user):
    """Generate SimpleJWT access and refresh tokens for a user."""
    refresh = RefreshToken.for_user(user)
    return {
        "refresh": str(refresh),
        "access": str(refresh.access_token),
    }


@api_view(["GET"])
@permission_classes([AllowAny])
def index(request):
    """Hero section data & destination list view."""
    destinations = Destination.objects.all()
    serializer = DestinationSerializer(destinations, many=True)

    return Response(
        {
            "hero": HERO,
            "destinations": serializer.data,
        },
        status=status.HTTP_200_OK,
    )


@api_view(["GET"])
@permission_classes([AllowAny])
def about(request):
    return Response({}, status=status.HTTP_200_OK)


@api_view(["GET", "POST"])
@permission_classes([AllowAny])
def contact(request):
    if request.method == "POST":
        serializer = ContactSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(date=timezone.now())
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    return Response(
        {"banner_image": "https://picsum.photos/seed/japan/1200/400"},
        status=status.HTTP_200_OK,
    )


@api_view(["POST"])
@permission_classes([AllowAny])
def signup(request):
    serializer = SignupSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response(
            {
                "message": "Account created successfully",
                "user": {"name": user.first_name, "email": user.email},
                "tokens": get_tokens(user),
            },
            status=status.HTTP_201_CREATED,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([AllowAny])
def login(request):
    email = request.data.get("email", "").strip()
    password = request.data.get("password", "")

    user = authenticate(request, username=email, password=password)
    if user is None:
        return Response(
            {"error": "Invalid email or password"},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    return Response(
        {
            "message": "Login successful",
            "user": {"name": user.first_name, "email": user.email},
            "tokens": get_tokens(user),
        },
        status=status.HTTP_200_OK,
    )


class FeedbackListCreateView(generics.ListCreateAPIView):
    serializer_class = FeedbackSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Feedback.objects.filter(is_approved=True)