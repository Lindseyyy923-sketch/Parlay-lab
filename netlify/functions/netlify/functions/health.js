
export default async (request, context) => {
  return new Response(
    JSON.stringify({
      success: true,
      app: "Parlay Lab",
      backend: "connected",
      sports: [
        "NBA",
        "NFL",
        "College Basketball",
        "College Football"
      ],
      liveData: "Awaiting provider connection"
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
};
