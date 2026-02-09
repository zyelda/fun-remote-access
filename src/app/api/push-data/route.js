import Pusher from "pusher";
import { NextResponse } from "next/server";

// Inisialisasi Pusher dengan Key yang kamu dapatkan dari dashboard Pusher
const pusher = new Pusher({
  appId: "2113248",
  key: "cb91ca2933dc221011d6",
  secret: "7f55efd35fee99dea582",
  cluster: "ap1",
  useTLS: true,
});

export async function POST(req) {
  try {
    // Membaca data yang dikirim oleh HP Target
    const data = await req.json();

    // Meneruskan data ke channel "remote-access" dengan event "update-data"
    await pusher.trigger("remote-access", "update-data", data);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Pusher Error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}