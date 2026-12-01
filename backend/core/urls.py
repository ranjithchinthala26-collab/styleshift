from django.urls import path
from core import views

urlpatterns = [
    # Health
    path("health", views.health_check, name="health_check"),

    # Authentication
    path("auth/register", views.auth_register, name="auth_register"),
    path("auth/login", views.auth_login, name="auth_login"),
    path("auth/logout", views.auth_logout, name="auth_logout"),
    path("auth/me", views.auth_me, name="auth_me"),

    # Core StyleShift Pipeline
    path("analyze", views.analyze_website, name="analyze_website"),
    path("transform", views.transform_or_generate, name="transform_styles"),
    path("generate", views.transform_or_generate, name="generate_prompt_styles"),
    path("verify", views.verify_domain, name="verify_domain"),
    path("deploy", views.deploy_version, name="deploy_version"),
    path("rollback/<uuid:deployment_id>", views.rollback_version, name="rollback_version"),
    path("deployments", views.list_history_and_deployments, name="list_deployments"),
    path("history", views.list_history_and_deployments, name="list_history"),
    path("export", views.export_zip, name="export_zip"),
    path("proxy", views.proxy_preview, name="proxy_preview"),
    path("site/<uuid:style_id>", views.serve_transformed_site, name="serve_transformed_site"),
]
