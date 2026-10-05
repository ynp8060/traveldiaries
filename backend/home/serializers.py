from django.contrib.auth.models import User
from rest_framework import serializers

from .models import Contact, Destination, ItineraryDay, Service, Feedback


class DestinationSerializer(serializers.ModelSerializer):
    image = serializers.URLField(source="image_url", required=False, allow_null=True)
    text = serializers.CharField(source="description")

    class Meta:
        model = Destination
        fields = ["id", "title", "text", "duration", "image", "image_url", "description"]
        extra_kwargs = {
            "description": {"write_only": True},
            "image_url": {"write_only": True},
        }


class ItineraryDaySerializer(serializers.ModelSerializer):
    day = serializers.IntegerField(source="day_number")

    class Meta:
        model = ItineraryDay
        fields = ["day", "title", "description", "overnight_stay"]


class DestinationDetailSerializer(serializers.ModelSerializer):
    """Full details, shown on the Learn More page (login required)."""
    image = serializers.URLField(source="image_url", read_only=True)
    text = serializers.CharField(source="description", read_only=True)
    itinerary = ItineraryDaySerializer(many=True, read_only=True, source="itinerary_days")

    class Meta:
        model = Destination
        fields = [
            "id", "title", "text", "duration", "image",
            "overview", "best_time", "price", "highlights", "itinerary",
        ]


class SignupSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=100)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=6)

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("This email is already registered.")
        return value

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data["email"],
            email=validated_data["email"],
            password=validated_data["password"],
            first_name=validated_data["name"],
        )


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ["id", "title", "description", "image_url", "order"]


class FeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feedback
        fields = ["id", "name", "location", "message", "rating", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError("Rating must be between 1 and 5.")
        return value