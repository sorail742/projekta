import { NextResponse } from "next/server";
import { SOCIAL_IMAGE_PATH } from "@/lib/site";

export function GET(request: Request) {
  return NextResponse.redirect(new URL(SOCIAL_IMAGE_PATH, request.url));
}
