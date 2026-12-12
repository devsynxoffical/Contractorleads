import { NextResponse } from "next/server";
import { requirePermission } from "@/lib/auth";
import { getDataQualityReport } from "@/lib/admin-data-quality";

export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await requirePermission("leads");
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  try {
    return NextResponse.json(await getDataQualityReport());
  } catch (err) {
    console.error("[admin/data-quality]", err);
    return NextResponse.json(
      { error: "Could not load data quality figures" },
      { status: 500 },
    );
  }
}
