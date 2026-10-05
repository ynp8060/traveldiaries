from django.db import models
from io import BytesIO
from django.core.files.base import ContentFile
from PIL import Image, ImageOps


def to_webp(uploaded, max_width, quality=80):
    uploaded.seek(0)
    img = ImageOps.exif_transpose(Image.open(uploaded)).convert("RGB")
    if img.width > max_width:
        h = int(img.height * max_width / img.width)
        img = img.resize((max_width, h), Image.LANCZOS)
    buf = BytesIO()
    img.save(buf, "WEBP", quality=quality)
    return ContentFile(buf.getvalue())


class Contact(models.Model):
    name = models.CharField(max_length=122)
    email = models.CharField(max_length=122)
    phone = models.CharField(max_length=12)
    date = models.DateField()

    def __str__(self):
        return self.name


class Destination(models.Model):
    title = models.CharField(max_length=250)
    description = models.TextField()
    duration = models.CharField(max_length=100)
    image_url = models.URLField(max_length=500, blank=True, null=True)  # old link, kept as fallback

    # Uploaded images (auto-resized to WebP when you save in admin)
    image = models.ImageField(upload_to="destinations/", blank=True)
    thumbnail = models.ImageField(upload_to="destinations/thumbs/", blank=True, editable=False)
    tagline = models.CharField(max_length=200, blank=True)

    # Extra details shown only after login (Learn More page)
    overview = models.TextField(blank=True)
    best_time = models.CharField(max_length=100, blank=True)
    price = models.CharField(max_length=100, blank=True)
    highlights = models.JSONField(default=list, blank=True)  # ["Pangong Lake", "Nubra Valley"]
    itinerary = models.JSONField(default=list, blank=True)   # old field, no longer used (kept so no data is lost)

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        # _committed is False only when a new file was just uploaded
        if self.image and not self.image._committed:
            name = self.image.name.rsplit(".", 1)[0].split("/")[-1] + ".webp"
            self.thumbnail.save(name, to_webp(self.image, 500, 75), save=False)
            self.image.save(name, to_webp(self.image, 1600, 80), save=False)
        super().save(*args, **kwargs)


class ItineraryDay(models.Model):
    destination = models.ForeignKey(
        Destination,
        related_name="itinerary_days",  # not "itinerary", because that name is taken by the JSONField above
        on_delete=models.CASCADE,
    )
    day_number = models.PositiveIntegerField()
    title = models.CharField(max_length=200)
    description = models.TextField()
    overnight_stay = models.CharField(max_length=100, blank=True)

    class Meta:
        ordering = ["day_number"]

    def __str__(self):
        return f"{self.destination} - Day {self.day_number}"


class DestinationImage(models.Model):
    destination = models.ForeignKey(Destination, related_name="gallery", on_delete=models.CASCADE)
    image = models.ImageField(upload_to="destinations/gallery/")
    caption = models.CharField(max_length=150, blank=True)

    def save(self, *args, **kwargs):
        if self.image and not self.image._committed:
            name = self.image.name.rsplit(".", 1)[0].split("/")[-1] + ".webp"
            self.image.save(name, to_webp(self.image, 900, 75), save=False)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.destination} image"


class Service(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    image_url = models.URLField(max_length=500, blank=True)
    order = models.PositiveIntegerField(default=0, help_text="Lower numbers show first")
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Feedback(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=100, blank=True)
    message = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)  # 1 to 5
    is_approved = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} ({self.rating}/5)"