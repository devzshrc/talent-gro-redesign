import { serve } from "bun";
import fifth from "./v5.html";
import fourth from "./v4.html";
import third from "./v3.html";
import alternate from "./v2.html";
import index from "./index.html";

const server = serve({
  routes: {
    "/v5": fifth,
    "/v5/*": fifth,
    "/v4": fourth,
    "/v4/*": fourth,
    "/v3": third,
    "/v3/*": third,
    "/v2": alternate,
    "/v2/*": alternate,
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/hello": {
      GET() {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      PUT() {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": (req) => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
