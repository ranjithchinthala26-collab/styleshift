from django.contrib import admin
from .models import Project, Analysis, Generation, Style, Lock, Deployment


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("name", "url", "status", "user", "created_at")
    search_fields = ("name", "url")
    list_filter = ("status",)


@admin.register(Analysis)
class AnalysisAdmin(admin.ModelAdmin):
    list_display = ("brand_name", "website_type", "ux_score", "confidence", "completed_at")
    list_filter = ("website_type",)


@admin.register(Generation)
class GenerationAdmin(admin.ModelAdmin):
    list_display = ("project", "mode", "selected_style_key", "approved", "created_at")
    list_filter = ("mode", "approved")


@admin.register(Style)
class StyleAdmin(admin.ModelAdmin):
    list_display = ("name", "preset_key", "purpose_match", "accent_color")


@admin.register(Lock)
class LockAdmin(admin.ModelAdmin):
    list_display = ("generation", "parameter", "enabled")


@admin.register(Deployment)
class DeploymentAdmin(admin.ModelAdmin):
    list_display = ("project", "version_label", "preset_name", "status", "consent_record", "deployed_at")
    list_filter = ("status", "consent_record", "backend_verified")
