import { test, expect } from '@playwright/test';

// for report use this cammand
//  npx playwright show-report --port=9330


// for run this test file 
//   npx playwright test tests/postReq.spec.ts




let value = "";

test.describe.serial('Objects API Tests', () => {

  test('TC001 POST request - Create object', async ({ request }) => {
    const response = await request.post('https://api.restful-api.dev/objects', {
      headers: { 'Content-Type': 'application/json' },
      data: {
        "name": "vivo t4",
        "data": {
          "year": 2024,
          "price": 18000,
          "CPU model": "Snapdragon 775",
          "Hard disk size": "128 GB"
        }
      }
    });

    console.log('Status Code:', response.status());
    const body = await response.json();
    expect(response.status()).toBe(200);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('name', 'vivo t4');

    value = body.id;
    console.log("Created ID:", value);
  });

  test('TC002 GET request - Fetch created object', async ({ request }) => {
    console.log("Using ID:", value); // Debugging check

    const response = await request.get(`https://api.restful-api.dev/objects/${value}`, {
      headers: { 'Content-Type': 'application/json' }
    });

    console.log('Status Code:', response.status());
    const text = await response.text();
    console.log("Response text:", text); // debug line

    const body = JSON.parse(text);
    expect(response.status()).toBe(200);
    expect(body).toHaveProperty('id', value);
    expect(body).toHaveProperty('name', 'vivo t4');
     expect(body).toHaveProperty('data');
    expect(body.data).toHaveProperty('year',2024);
     expect(body.data).toHaveProperty('price');
    expect(body.data).toHaveProperty('CPU model');
    expect(body.data).toHaveProperty('Hard disk size');


  });

  test('TC003 PATCH request - Update object', async ({ request }) => {
    const response = await request.patch(`https://api.restful-api.dev/objects/${value}`, {
      headers: { 'Content-Type': 'application/json' },
      data: { "name": "IQOO UPDATE NAME OF VIVO" }
    });

    console.log('Status Code:', response.status());
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body).toHaveProperty('id', value);
    expect(body).toHaveProperty('name', 'IQOO UPDATE NAME OF VIVO');
expect(body).toHaveProperty('data');
     expect(body.data).toHaveProperty('year',2024);
    expect(body.data).toHaveProperty('price',18000);
     expect(body.data).toHaveProperty('CPU model');
    expect(body.data).toHaveProperty('Hard disk size');


  });
});
