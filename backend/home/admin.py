from django.contrib import admin
from .models import Contact, Destination, ItineraryDay, DestinationImage, Service, Feedback


class ItineraryDayInline(admin.TabularInline):
    model = ItineraryDay
    extra = 1

class GalleryInline(admin.TabularInline):
    model = DestinationImage
    extra = 1

@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    list_display = ("title", "duration")
    inlines = [ItineraryDayInline, GalleryInline]



admin.site.register(Contact)


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("title", "order", "is_active")
    list_editable = ("order", "is_active")
    search_fields = ("title",)


@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ("name", "rating", "is_approved", "created_at")
    list_editable = ("is_approved",)