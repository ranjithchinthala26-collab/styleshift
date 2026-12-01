import { NextRequest, NextResponse } from "next/server";
import { generateTransformation } from "@/lib/transformer";
import { createExportZip } from "@/lib/exporter";
import { AnalysisReport } from "@/lib/analyzer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, title, presetId, report } = body;

    const targetReport: AnalysisReport = {
      url: report?.url || url || "https://example.com",
      title: report?.title || title || "Transformed Project",
      layout: report?.layout || "Hero → Feature Grid → Pricing → Testimonials → Footer",
      colors: Array.isArray(report?.colors) && report.colors.length > 0
        ? report.colors
        : ["#1A73E8", "#0F172A", "#FFFFFF", "#64748B"],
      typography: report?.typography || "Inter + Satoshi (Modern Sans)",
      components: Array.isArray(report?.components) && report.components.length > 0
        ? report.components
        : ["Navigation", "Hero CTA", "Cards", "Pricing Tables", "Forms"],
      industry: report?.industry || "SaaS Platform",
      audience: report?.audience || "Developers & Startups",
      uxScore: typeof report?.uxScore === "number" ? report.uxScore : 87,
    };

    const pkg = generateTransformation(targetReport, presetId || "cyber-neon");
    const zipBuffer = await createExportZip(pkg);

    return new Response(new Uint8Array(zipBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="styleshift-${pkg.preset.id}-theme.zip"`,
      },
    });
  } catch (error: any) {
    console.error("Export error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to generate export zip" },
      { status: 500 }
    );
  }
}
