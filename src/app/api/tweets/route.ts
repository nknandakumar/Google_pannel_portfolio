import { NextResponse } from "next/server";

export async function GET() {
  try {
    const userId = process.env.TWITTER_USER_ID;
    const bearer = process.env.TWITTER_BEARER_TOKEN;

    if (!userId || !bearer) {
      const missing = [!userId && "TWITTER_USER_ID", !bearer && "TWITTER_BEARER_TOKEN"].filter(Boolean).join(", ");
      return NextResponse.json(
        { error: `Missing environment variables: ${missing}` },
        { status: 500 }
      );
    }

    const params = new URLSearchParams({
      max_results: "4",
      "tweet.fields": "id,text,created_at",
    });

    const url = `https://api.twitter.com/2/users/${userId}/tweets?${params.toString()}`;
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${bearer}`,
      },
      cache: "no-store", // always get fresh tweets
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return NextResponse.json(
        { error: "Failed to fetch tweets", upstream: text || undefined },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error fetching tweets:", error);
    return NextResponse.json(
      { error: "Failed to fetch tweets" },
      { status: 500 }
    );
  }
}
