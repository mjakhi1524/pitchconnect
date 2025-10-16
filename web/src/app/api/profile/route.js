import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const rows = await sql`
      SELECT id, name, email, image, user_type, company_name, bio, website, 
             location, investment_focus, investment_size_min, investment_size_max, 
             investment_stage, industry, linkedin, twitter, onboarding_complete
      FROM auth_users 
      WHERE id = ${userId} 
      LIMIT 1
    `;
    
    const user = rows?.[0] || null;
    return Response.json({ user });
  } catch (err) {
    console.error("GET /api/profile error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();
    
    const {
      user_type,
      company_name,
      firm_name,
      bio,
      website,
      location,
      investment_focus,
      investment_size_min,
      investment_size_max,
      investment_stage,
      industry,
      linkedin,
      twitter,
      onboarding_complete
    } = body || {};

    const setClauses = [];
    const values = [];

    if (typeof user_type === "string" && user_type.trim().length > 0) {
      setClauses.push(`user_type = $${values.length + 1}`);
      values.push(user_type.trim());
    }

    if (typeof company_name === "string" && company_name.trim().length > 0) {
      setClauses.push(`company_name = $${values.length + 1}`);
      values.push(company_name.trim());
    }

    if (typeof bio === "string" && bio.trim().length > 0) {
      setClauses.push(`bio = $${values.length + 1}`);
      values.push(bio.trim());
    }

    if (typeof website === "string" && website.trim().length > 0) {
      setClauses.push(`website = $${values.length + 1}`);
      values.push(website.trim());
    }

    if (typeof location === "string" && location.trim().length > 0) {
      setClauses.push(`location = $${values.length + 1}`);
      values.push(location.trim());
    }

    if (typeof investment_focus === "string" && investment_focus.trim().length > 0) {
      setClauses.push(`investment_focus = $${values.length + 1}`);
      values.push(investment_focus.trim());
    }

    if (typeof investment_size_min === "number") {
      setClauses.push(`investment_size_min = $${values.length + 1}`);
      values.push(investment_size_min);
    }

    if (typeof investment_size_max === "number") {
      setClauses.push(`investment_size_max = $${values.length + 1}`);
      values.push(investment_size_max);
    }

    if (typeof investment_stage === "string" && investment_stage.trim().length > 0) {
      setClauses.push(`investment_stage = $${values.length + 1}`);
      values.push(investment_stage.trim());
    }

    if (typeof industry === "string" && industry.trim().length > 0) {
      setClauses.push(`industry = $${values.length + 1}`);
      values.push(industry.trim());
    }

    if (typeof linkedin === "string" && linkedin.trim().length > 0) {
      setClauses.push(`linkedin = $${values.length + 1}`);
      values.push(linkedin.trim());
    }

    if (typeof twitter === "string" && twitter.trim().length > 0) {
      setClauses.push(`twitter = $${values.length + 1}`);
      values.push(twitter.trim());
    }

    if (typeof onboarding_complete === "boolean") {
      setClauses.push(`onboarding_complete = $${values.length + 1}`);
      values.push(onboarding_complete);
    }

    if (setClauses.length === 0) {
      return Response.json(
        { error: "No valid fields to update" },
        { status: 400 }
      );
    }

    const finalQuery = `
      UPDATE auth_users 
      SET ${setClauses.join(", ")} 
      WHERE id = $${values.length + 1} 
      RETURNING id, name, email, image, user_type, company_name, bio, website, 
                location, investment_focus, investment_size_min, investment_size_max, 
                investment_stage, industry, linkedin, twitter, onboarding_complete
    `;

    const result = await sql(finalQuery, [...values, userId]);
    const updated = result?.[0] || null;

    // If this is a new investor, create investor record
    if (updated?.user_type === "investor" && onboarding_complete) {
      const existingInvestor = await sql`
        SELECT id FROM investors WHERE user_id = ${userId}
      `;
      
      if (existingInvestor.length === 0) {
        await sql`
          INSERT INTO investors (
            user_id, firm_name, investment_size_min, investment_size_max,
            preferred_stages, preferred_industries
          ) VALUES (
            ${userId}, 
            ${firm_name || null}, 
            ${investment_size_min || null}, 
            ${investment_size_max || null},
            ${investment_stage ? [investment_stage] : null},
            ${industry ? [industry] : null}
          )
        `;
      }
    }

    return Response.json({ user: updated });
  } catch (err) {
    console.error("PUT /api/profile error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}