import { join } from 'path';

export const swaggerServers = (port: string | number) => [
  {
    url: `http://localhost:${port}`,
    description: 'Development server (HTTP)',
  },
  {
    url: `https://localhost:${port}`,
    description: 'Development server (HTTPS)',
  },
];

export const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Express API with Swagger',
      version: '1.0.0',
      description: 'REST API documentation using Swagger/OpenAPI',
    },
    servers: swaggerServers(3000),
  },
  apis: [
    join(__dirname, 'models', '*.{ts,js}'),
    join(__dirname, 'routes', '!(*.test).{ts,js}'),
  ],
};
