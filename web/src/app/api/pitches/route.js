import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const industryFilter = url.searchParams.get("industry");
    const locationFilter = url.searchParams.get("location");
    const stageFilter = url.searchParams.get("stage");
    const minFunding = url.searchParams.get("minFunding");
    const maxFunding = url.searchParams.get("maxFunding");
    const founderId = url.searchParams.get("founder_id");

    let baseQuery = `
      SELECT s.*, u.name as founder_name, u.email as founder_email
      FROM startups s
      JOIN auth_users u ON s.founder_id = u.id
      WHERE 1=1
    `;
    
    const conditions = [];
    const values = [];

    if (founderId) {
      conditions.push(`s.founder_id = $${values.length + 1}`);
      values.push(parseInt(founderId));
    }

    if (industryFilter) {
      conditions.push(`s.industry = $${values.length + 1}`);
      values.push(industryFilter);
    }

    if (locationFilter) {
      conditions.push(`s.location ILIKE $${values.length + 1}`);
      values.push(`%${locationFilter}%`);
    }

    if (stageFilter) {
      conditions.push(`s.investment_stage = $${values.length + 1}`);
      values.push(stageFilter);
    }

    if (minFunding) {
      conditions.push(`s.funding_amount >= $${values.length + 1}`);
      values.push(parseInt(minFunding));
    }

    if (maxFunding) {
      conditions.push(`s.funding_amount <= $${values.length + 1}`);
      values.push(parseInt(maxFunding));
    }

    if (conditions.length > 0) {
      baseQuery += ` AND ${conditions.join(" AND ")}`;
    }

    baseQuery += ` ORDER BY s.created_at DESC`;

    const pitches = await sql(baseQuery, values);

    return Response.json({ pitches });
  } catch (err) {
    console.error("GET /api/pitches error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const founderId = session.user.id;
    const body = await request.json();
    
    const {
      company_name,
      website,
      description,
      pitch_video_url,
      pitch_deck_url,
      industry,
      location,
      investment_stage,
      funding_amount,
      employee_count,
      founded_year
    } = body;

    if (!company_name || !description) {
      return Response.json(
        { error: "Company name and description are required" },
        { status: 400 }
      );
    }

    // Check if user can create/edit pitch (48 hour rule)
    const existingPitch = await sql`
      SELECT can_edit_after FROM startups 
      WHERE founder_id = ${founderId} 
      ORDER BY created_at DESC 
      LIMIT 1
    `;

    if (existingPitch.length > 0) {
      const canEditAfter = new Date(existingPitch[0].can_edit_after);
      const now = new Date();
      
      if (now < canEditAfter) {
        const hoursLeft = Math.ceil((canEditAfter - now) / (1000 * 60 * 60));
        return Response.json(
          { error: `You can edit your pitch again in ${hoursLeft} hours` },
          { status: 429 }
        );
      }
    }

    // Set can_edit_after to 48 hours from now
    const canEditAfter = new Date();
    canEditAfter.setHours(canEditAfter.getHours() + 48);

    const pitch = await sql`
      INSERT INTO startups (
        founder_id, company_name, website, description, pitch_video_url, 
        pitch_deck_url, industry, location, investment_stage, funding_amount,
        employee_count, founded_year, can_edit_after
      ) VALUES (
        ${founderId}, ${company_name}, ${website || null}, ${description},
        ${pitch_video_url || null}, ${pitch_deck_url || null}, ${industry || null},
        ${location || null}, ${investment_stage || null}, ${funding_amount || null},
        ${employee_count || null}, ${founded_year || null}, ${canEditAfter}
      )
      RETURNING *
    `;

    return Response.json({ pitch: pitch[0] });
  } catch (err) {
    console.error("POST /api/pitches error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}