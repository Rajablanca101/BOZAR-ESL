// Before using this route, run the following SQL in your Supabase SQL editor:
//
// CREATE TABLE IF NOT EXISTS site_content (
//   section TEXT PRIMARY KEY,
//   data JSONB NOT NULL,
//   updated_at TIMESTAMPTZ DEFAULT NOW()
// );
//
// CREATE OR REPLACE FUNCTION update_site_content_updated_at()
// RETURNS TRIGGER AS $$
// BEGIN
//   NEW.updated_at = NOW();
//   RETURN NEW;
// END;
// $$ LANGUAGE plpgsql;
//
// CREATE TRIGGER site_content_updated_at
// BEFORE UPDATE ON site_content
// FOR EACH ROW EXECUTE FUNCTION update_site_content_updated_at();

import { createClient } from "@supabase/supabase-js";
import { NextRequest } from "next/server";
import { eslWords } from "../../data/words";
import { expressionSections } from "../../data/expressionsData";
import { phrasalVerbs } from "../../data/phrases";
import { diminutives } from "../../data/diminutives";
import { homophones } from "../../data/homophones";
import { trueFalseItems } from "../../data/trueFalse";

const SUPABASE_URL = "https://bahazugxprqalmglbaae.supabase.co";

export async function POST(request: NextRequest) {
  const seedKey = request.headers.get("x-seed-key");

  if (!seedKey || seedKey !== process.env.ADMIN_EMAIL) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const adminClient = createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY!);

    const rows = [
      { section: "words", data: eslWords },
      { section: "expressions", data: expressionSections },
      { section: "phrases", data: phrasalVerbs },
      { section: "diminutives", data: diminutives },
      { section: "homophones", data: homophones },
      { section: "truefalse", data: trueFalseItems },
    ];

    const { error } = await adminClient
      .from("site_content")
      .upsert(rows, { onConflict: "section" });

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({
      success: true,
      seeded: {
        words: eslWords.length,
        expressionSections: expressionSections.length,
        phrasalVerbGroups: phrasalVerbs.length,
      },
    });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
