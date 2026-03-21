export async function POST(req) {
  try {
    const body = await req.json();

    console.log("New Contact Message:", body);

    return new Response(
      JSON.stringify({ message: "Success" }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Error" }),
      { status: 500 }
    );
  }
}