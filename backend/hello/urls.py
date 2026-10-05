from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

admin.site.site_header = "Travel Diaries Admin"
admin.site.site_title = "Travel Diaries Portal"
admin.site.index_title = "Welcome to Travel Diaries Researcher Portal"

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('home.urls')),
]
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)