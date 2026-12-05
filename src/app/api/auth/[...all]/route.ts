import { auth } from "@/lib/auth"; // path to your auth file
import { ensureMongoConnection } from "@/lib/mongodb";
import { toNextJsHandler } from "better-auth/next-js";

const handler = toNextJsHandler(auth);

export const GET = async (request: Request) => {
  await ensureMongoConnection();
  return handler.GET(request);
};

export const POST = async (request: Request) => {
  await ensureMongoConnection();
  return handler.POST(request);
};
