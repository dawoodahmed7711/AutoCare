import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function getAdminFromToken() {
  const token = (await cookies()).get("token")?.value;

  if (!token || !process.env.TOKEN_SECRET) {
    throw new Error("Unauthorized");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.TOKEN_SECRET);
  } catch {
    throw new Error("Unauthorized");
  }

  if (typeof decoded !== "object" || typeof decoded.id !== "string") {
    throw new Error("Unauthorized");
  }

  if (decoded.isAdmin !== true) {
    throw new Error("Forbidden");
  }

  return decoded.id;
}
