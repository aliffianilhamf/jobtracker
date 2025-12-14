import swaggerJSDoc from "swagger-jsdoc";

const options: swaggerJSDoc.Options = {
  definition: {
    // Swagger definition
    openapi: "3.0.0", // Version of OpenAPI
    info: {
      title: "Backend Job Tracker API", // Title of the API
      version: "1.0.0", // Version of the API
      description: "API documentation for the Backend Job Tracker project", // Description of the API
    },
    servers: [
      // Server information
      {
        url: "http://localhost:5000", // URL of the server
        description: "Job Tracker Development server", // Description of the server
      },
    ],
    components: {
      // Components for reusable schemas and security definitions
      securitySchemes: {
        // Security schemes
        bearerAuth: {
          // Bearer authentication. bearer is the name of the security scheme
          type: "http", // Type of the security scheme
          scheme: "bearer", // Scheme of the security scheme
          bearerFormat: "JWT", // Format of the bearer token
        },
      },
    },
    security: [{ bearerauth: [] }], // Apply bearer authentication globally
  },
  apis: ["./src/routes/*.ts", "./src/controllers/*.ts"], // Path to the API docs
};

export const spec = swaggerJSDoc(options);

export default spec;
