import { describe, expect, it } from 'vitest';
import swaggerJsdoc from 'swagger-jsdoc';
import { swaggerOptions } from './swagger-options';

describe('OpenAPI specification', () => {
  it('describes the product and delivery models and their routes', () => {
    const specification = swaggerJsdoc(swaggerOptions);

    expect(specification).toMatchObject({
      components: {
        schemas: {
          Product: {
            properties: {
              productId: { readOnly: true },
              supplierId: { type: 'integer' },
              sku: { type: 'string' },
              unit: { type: 'string' },
            },
          },
          Delivery: {
            properties: {
              supplierId: { type: 'integer' },
              deliveryDate: { type: 'string' },
            },
          },
        },
      },
      paths: {
        '/api/products': expect.any(Object),
        '/api/deliveries': expect.any(Object),
      },
    });
    expect(specification).not.toHaveProperty('components.schemas.Product.properties.stockLevel');
    expect(specification).not.toHaveProperty('components.schemas.Delivery.properties.orderId');
  });
});
