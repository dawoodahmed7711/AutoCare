import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function getDataFromToken() {
  const token = (await cookies()).get("token")?.value;

  if (!token || !process.env.TOKEN_SECRET) {
    throw new Error("Unauthorized");
  }

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);

    if (typeof decoded !== "object" || typeof decoded.id !== "string") {
      throw new Error("Unauthorized");
    }

    return decoded.id;
  } catch {
    throw new Error("Unauthorized");
  }
}
