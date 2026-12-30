import {handle} from "./sawer.mjs";
const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
Deno.serve((req: Request) => handle(req, {
  key: Deno.env.get("SAWERIA_STREAM_KEY"),
  save: async (row: unknown) => (await fetch(Deno.env.get("SUPABASE_URL") + "/rest/v1/rpc/s2_sawer_add", {
    method: "POST",
    headers: {apikey: service, Authorization: "Bearer " + service, "Content-Type": "application/json"},
    body: JSON.stringify(row),
  })).ok,
}));
