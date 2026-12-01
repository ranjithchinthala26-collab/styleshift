from django.contrib import admin
from django.urls import include, path
from core import views

urlpatterns = [
    path("", views.health_check, name="root_health_check"),
    path("admin/", admin.site.urls),
    path("api/", include("core.urls")),
]
