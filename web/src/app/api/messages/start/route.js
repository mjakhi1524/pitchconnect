import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();
    const { recipient_id } = body;

    if (!recipient_id) {
      return Response.json(
        { error: "Recipient ID is required" },
        { status: 400 }
      );
    }

    if (userId === recipient_id) {
      return Response.json(
        { error: "Cannot start conversation with yourself" },
        { status: 400 }
      );
    }

    // Check if conversation already exists
    const existingConversation = await sql`
      SELECT id FROM conversations 
      WHERE (participant_1 = ${userId} AND participant_2 = ${recipient_id})
         OR (participant_1 = ${recipient_id} AND participant_2 = ${userId})
      LIMIT 1
    `;

    if (existingConversation.length > 0) {
      return Response.json({ 
        conversation_id: existingConversation[0].id,
        existing: true
      });
    }

    // Create new conversation
    const conversation = await sql`
      INSERT INTO conversations (participant_1, participant_2)
      VALUES (${userId}, ${recipient_id})
      RETURNING id
    `;

    return Response.json({ 
      conversation_id: conversation[0].id,
      existing: false
    });
  } catch (err) {
    console.error("POST /api/messages/start error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}