import json
from django.test import TestCase, Client
from core.models import Project, Analysis, Generation, Deployment, Lock
from core.services.analyzer import WebsiteClassifier, AnalysisService
from core.services.prompt_interpreter import PromptInterpreter
from core.services.style_generator import StyleGenerationService


class StyleShiftBackendTests(TestCase):
    def setUp(self):
        self.client = Client()

    def test_website_classifier_12_types(self):
        res = WebsiteClassifier.classify("spotify.com", "Spotify Web Player", "listen song album playlist")
        self.assertEqual(res["type"], "music")
        self.assertGreaterEqual(res["confidence"], 0.85)

        res2 = WebsiteClassifier.classify("shopify.com", "Shopify Store", "shop cart checkout buy")
        self.assertEqual(res2["type"], "ecommerce")

    def test_prompt_interpreter_and_lock_hints(self):
        intent = PromptInterpreter.interpret(
            "Make it cyberpunk neon dark mode with cyan glow and keep logo and preserve font"
        )
        self.assertEqual(intent["recommendedPreset"], "cyber-neon")
        self.assertTrue(intent["suggestedLocks"].get("logo"))
        self.assertTrue(intent["suggestedLocks"].get("font"))
        self.assertGreaterEqual(intent["confidence"], 0.8)

    def test_parameter_locking_preservation(self):
        report = {
            "url": "https://stripe.com",
            "title": "Stripe",
            "brandName": "Stripe",
            "type": "saas",
            "secondaryColor": "#0A2540",
            "typography": "Georgia, serif",
            "layout": "Hero -> Grid",
            "uxScore": 90,
        }
        pkg = StyleGenerationService.generate_package(
            report,
            "cyber-neon",
            locks={"background": True, "font": True, "logo": True, "components": False},
        )
        self.assertEqual(pkg["tokens"]["colors"]["background"], "#0A2540")
        self.assertEqual(pkg["tokens"]["typography"]["fontFamily"], "Georgia, serif")
        self.assertTrue(pkg["locks"]["logo"])

    def test_auth_register_login_and_validation(self):
        # Register new user
        reg = self.client.post(
            "/api/auth/register",
            data=json.dumps({"name": "Ranjith", "email": "ranjith@test.edu", "password": "secret123"}),
            content_type="application/json",
        )
        self.assertEqual(reg.status_code, 200)
        self.assertTrue(reg.json()["success"])

        # Sign out
        self.client.post("/api/auth/logout")

        # Unregistered email -> 404
        missing = self.client.post(
            "/api/auth/login",
            data=json.dumps({"email": "unknown@test.edu", "password": "secret123"}),
            content_type="application/json",
        )
        self.assertEqual(missing.status_code, 404)
        self.assertTrue(missing.json()["notRegistered"])

        # Wrong password -> 401
        wrong = self.client.post(
            "/api/auth/login",
            data=json.dumps({"email": "ranjith@test.edu", "password": "wrong"}),
            content_type="application/json",
        )
        self.assertEqual(wrong.status_code, 401)

        # Valid login -> 200
        ok = self.client.post(
            "/api/auth/login",
            data=json.dumps({"email": "ranjith@test.edu", "password": "secret123"}),
            content_type="application/json",
        )
        self.assertEqual(ok.status_code, 200)

    def test_full_analyze_generate_deploy_and_rollback_pipeline(self):
        # Analyze
        an = self.client.post(
            "/api/analyze",
            data=json.dumps({"url": "http://127.0.0.1"}),  # private IP handled gracefully by heuristic
            content_type="application/json",
        )
        self.assertEqual(an.status_code, 200)
        an_data = an.json()
        self.assertTrue(an_data["success"])
        analysis_id = an_data["id"]
        project_id = an_data["projectId"]

        # Prompt-based generate with parameter locks
        gen = self.client.post(
            "/api/generate",
            data=json.dumps({
                "analysisId": analysis_id,
                "mode": "prompt",
                "prompt": "Clean luxury apple minimal aesthetic",
                "locks": {"background": False, "font": True, "logo": True, "components": False},
            }),
            content_type="application/json",
        )
        self.assertEqual(gen.status_code, 200)
        gen_data = gen.json()
        self.assertEqual(gen_data["intent"]["recommendedPreset"], "apple-minimal")
        self.assertEqual(Lock.objects.count(), 4)
        self.assertIn("improvedSiteUrl", gen_data)

        # Verify standalone improved URL serves complete redesigned HTML
        site_res = self.client.get(gen_data["improvedSiteUrl"])
        self.assertEqual(site_res.status_code, 200)
        self.assertIn("Automatic UI/UX Upgrades Applied", site_res.content.decode("utf-8"))

        # Deploy version v1.0.0
        dep = self.client.post(
            "/api/deploy",
            data=json.dumps({
                "projectId": project_id,
                "generationId": gen_data["id"],
                "presetId": "apple-minimal",
                "consent": True,
                "fullName": "Ranjith",
                "email": "ranjith@test.edu",
                "company": "NMREC",
            }),
            content_type="application/json",
        )
        self.assertEqual(dep.status_code, 200)
        dep_data = dep.json()["deployment"]
        self.assertEqual(dep_data["versionLabel"], "v1.0.0")
        self.assertEqual(dep_data["status"], "deployed")

        # Rollback
        rb = self.client.post(f"/api/rollback/{dep_data['id']}")
        self.assertEqual(rb.status_code, 200)
        self.assertEqual(rb.json()["deployment"]["status"], "rolled_back")

        # Export zip
        zip_res = self.client.post(
            "/api/export",
            data=json.dumps({"url": "https://example.com", "presetId": "cyber-neon"}),
            content_type="application/json",
        )
        self.assertEqual(zip_res.status_code, 200)
        self.assertEqual(zip_res["Content-Type"], "application/zip")

        # Health check
        health_res = self.client.get("/api/health")
        self.assertEqual(health_res.status_code, 200)
        self.assertEqual(health_res.json()["status"], "ok")
