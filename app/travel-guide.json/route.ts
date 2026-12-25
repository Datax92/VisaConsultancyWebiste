// Static data file for the Travel Guide assistant: built once, loaded by the chat when it opens.
import { guideData } from "@/lib/guide-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json(guideData());
}
