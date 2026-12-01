import json
import uuid
from django.db import models
from django.contrib.auth.models import User


class Project(models.Model):
    """Represents a website transformation project (Section 5.3.1 Class Diagram)."""
    STATUS_CHOICES = [
        ("analyzing", "Analyzing"),
        ("analyzed", "Analyzed"),
        ("generated", "Generated"),
        ("deployed", "Deployed"),
        ("rolled_back", "Rolled Back"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        User, null=True, blank=True, on_delete=models.SET_NULL, related_name="projects"
    )
    name = models.CharField(max_length=255)
    url = models.URLField(max_length=1000)
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="analyzing")
    created_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} ({self.url})"


class Analysis(models.Model):
    """Stores semantic website analysis results for a Project (Section 5.3.1)."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    project = models.OneToOneField(
        Project, on_delete=models.CASCADE, related_name="analysis"
    )
    website_type = models.CharField(max_length=64, default="saas")
    purpose = models.CharField(max_length=255, default="Modern Web Platform")
    audience = models.CharField(max_length=255, default="Developers & Startups")
    brand_name = models.CharField(max_length=255, default="Website")
    logo_url = models.URLField(max_length=1000, blank=True, default="")
    primary_color = models.CharField(max_length=32, default="#22D3EE")
    secondary_color = models.CharField(max_length=32, default="#0F172A")
    colors_json = models.TextField(default='["#1A73E8","#0F172A","#FFFFFF","#64748B"]')
    pages_json = models.TextField(default='["Home","Features","Pricing","Contact"]')
    components_json = models.TextField(default='["Navigation","Hero CTA","Cards"]')
    user_flow_json = models.TextField(default='["Landing","Explore Features","Action CTA"]')
    layout = models.CharField(
        max_length=512,
        default="Hero -> Feature Grid -> Pricing -> Testimonials -> Footer",
    )
    typography = models.CharField(max_length=255, default="Inter + Satoshi (Modern Sans)")
    ux_score = models.IntegerField(default=87)
    confidence = models.FloatField(default=0.92)
    raw_metadata_json = models.TextField(default="{}")
    completed_at = models.DateTimeField(auto_now_add=True)

    def to_report_dict(self):
        return {
            "id": str(self.id),
            "projectId": str(self.project_id),
            "url": self.project.url,
            "title": self.brand_name,
            "type": self.website_type,
            "purpose": self.purpose,
            "industry": self.website_type.replace("-", " ").title()
            if self.website_type != "saas"
            else "SaaS Platform",
            "audience": self.audience,
            "brandName": self.brand_name,
            "logoUrl": self.logo_url,
            "primaryColor": self.primary_color,
            "secondaryColor": self.secondary_color,
            "colors": json.loads(self.colors_json),
            "pages": json.loads(self.pages_json),
            "components": json.loads(self.components_json),
            "userFlow": json.loads(self.user_flow_json),
            "layout": self.layout,
            "typography": self.typography,
            "uxScore": self.ux_score,
            "confidence": self.confidence,
            "metadata": json.loads(self.raw_metadata_json),
        }

    def __str__(self):
        return f"Analysis({self.project.url} -> {self.website_type})"


class Generation(models.Model):
    """Represents a style generation session (attached or prompt-based)."""
    MODE_CHOICES = [
        ("attached", "Attached Preview"),
        ("prompt", "Prompt Studio"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    project = models.ForeignKey(
        Project, on_delete=models.CASCADE, related_name="generations"
    )
    analysis = models.ForeignKey(
        Analysis, on_delete=models.CASCADE, related_name="generations"
    )
    mode = models.CharField(max_length=16, choices=MODE_CHOICES, default="attached")
    prompt = models.TextField(blank=True, default="")
    intent_json = models.TextField(default="{}")
    locks_json = models.TextField(
        default='{"background":false,"font":false,"logo":true,"components":false}'
    )
    selected_style_key = models.CharField(max_length=64, blank=True, default="")
    approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Generation({self.mode} - {self.project.name})"


class Style(models.Model):
    """Represents an individual generated style alternative (Section 5.3.1)."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    generation = models.ForeignKey(
        Generation, on_delete=models.CASCADE, related_name="styles"
    )
    preset_key = models.CharField(max_length=64)
    name = models.CharField(max_length=128)
    description = models.CharField(max_length=255)
    bg_gradient = models.CharField(max_length=512)
    accent_color = models.CharField(max_length=64)
    border_style = models.CharField(max_length=255)
    typography = models.CharField(max_length=255)
    icon = models.CharField(max_length=32, default="✨")
    purpose_match = models.FloatField(default=4.6)
    rationale = models.TextField(blank=True, default="")
    tokens_json = models.TextField(default="{}")
    css = models.TextField()
    generated_html = models.TextField(default="")
    preview_url = models.CharField(max_length=1000, blank=True, default="")

    def __str__(self):
        return f"{self.name} (Match: {self.purpose_match}/5)"


class Lock(models.Model):
    """Parameter-level preservation locks (Section 4.3.2 & 5.3.1)."""
    PARAM_CHOICES = [
        ("background", "Background"),
        ("font", "Font"),
        ("logo", "Logo"),
        ("components", "Components"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    generation = models.ForeignKey(
        Generation, on_delete=models.CASCADE, related_name="locks"
    )
    parameter = models.CharField(max_length=32, choices=PARAM_CHOICES)
    enabled = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.parameter}={self.enabled}"


class Deployment(models.Model):
    """Versioned consent-based deployment with rollback snapshot (Section 4.3.4 & 5.3.1)."""
    STATUS_CHOICES = [
        ("verified", "Verified"),
        ("deployed", "Deployed"),
        ("rolled_back", "Rolled Back"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    project = models.ForeignKey(
        Project, on_delete=models.CASCADE, related_name="deployments"
    )
    generation = models.ForeignKey(
        Generation, null=True, blank=True, on_delete=models.SET_NULL, related_name="deployments"
    )
    style = models.ForeignKey(
        Style, null=True, blank=True, on_delete=models.SET_NULL, related_name="deployments"
    )
    version_label = models.CharField(max_length=32, default="v1.0.0")
    preset_id = models.CharField(max_length=64, default="cyber-neon")
    preset_name = models.CharField(max_length=128, default="Cyber Neon")
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="deployed")
    consent_record = models.BooleanField(default=False)
    full_name = models.CharField(max_length=255, default="Verified Developer")
    email = models.EmailField(default="dev@company.com")
    company = models.CharField(max_length=255, default="Independent")
    backend_verified = models.BooleanField(default=True)
    rollback_available = models.BooleanField(default=True)
    rollback_snapshot_json = models.TextField(default="{}")
    changelog_note = models.TextField(blank=True, default="")
    deployed_at = models.DateTimeField(auto_now_add=True)
    rolled_back_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-deployed_at"]

    def to_dict(self):
        return {
            "id": str(self.id),
            "projectId": str(self.project_id),
            "projectName": self.project.name,
            "url": self.project.url,
            "versionLabel": self.version_label,
            "presetId": self.preset_id,
            "presetName": self.preset_name,
            "status": self.status,
            "consentRecord": self.consent_record,
            "fullName": self.full_name,
            "email": self.email,
            "company": self.company,
            "backendVerified": self.backend_verified,
            "rollbackAvailable": self.rollback_available,
            "rollbackSnapshot": json.loads(self.rollback_snapshot_json or "{}"),
            "changelogNote": self.changelog_note,
            "deployedAt": self.deployed_at.isoformat(),
            "rolledBackAt": self.rolled_back_at.isoformat() if self.rolled_back_at else None,
        }

    def __str__(self):
        return f"{self.project.name} {self.version_label} [{self.status}]"
