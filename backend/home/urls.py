from django.urls import path
from home import views
from .views import DestinationListCreateView, DestinationDetailView, FeedbackListCreateView

urlpatterns = [
    path("home/", views.index, name='home'),
    path("about/", views.about, name='about'),
    path("contact/", views.contact, name='contact'),
    path("signup/", views.signup),
    path("login/", views.login),
    path("destinations/", DestinationListCreateView.as_view(), name="destination-list-create"),
    path("destinations/<int:pk>/", DestinationDetailView.as_view(), name="destination-detail"),
    path("services/", views.ServiceListView.as_view(), name="services"),
    path('feedback/', FeedbackListCreateView.as_view(), name='feedback'),
]