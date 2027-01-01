
export default async (request, context) => {
  const apiKey = process.env.PROPLINE_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "Missing PropLine API key" },
      { status: 500 }
    );
  }

  const url = new URL(request.url);
  const sport = url.searchParams.get("sport");
  const type = url.searchParams.get("type") || "sports";

  const allowedSports = [
    "basketball_nba",
    "football_nfl",
    "basketball_ncaab",
    "football_ncaaf"
  ];

  if (type !== "sports" && !allowedSports.includes(sport)) {
    return Response.json(
      { error: "Invalid sport" },
      { status: 400 }
    );
  }

  const allowedTypes = ["sports", "events", "odds", "scores"];

  if (!allowedTypes.includes(type)) {
    return Response.json(
      { error: "Invalid data type" },
      { status: 400 }
    );
  }

  let endpoint = "/sports";

  if (type !== "sports") {
    endpoint += `/${sport}/${type}`;
  }

  const markets = url.searchParams.get("markets");

  const apiUrl = new URL(
    `https://api.prop-line.com/v1${endpoint}`
  );

  if (markets && type === "odds") {
    apiUrl.searchParams.set("markets", markets);
  }

  try {
    const response = await fetch(apiUrl, {
      headers: {
        "X-API-Key": apiKey,
        "Accept": "application/json"
      }
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status
    });

  } catch (error) {
    return Response.json(
      { error: "Sports data connection failed" },
      { status: 502 }
    );
  }
};
