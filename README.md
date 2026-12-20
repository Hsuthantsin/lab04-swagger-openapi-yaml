# 66-131217 Lab 04 — Customers, Products & Orders API (OpenAPI 3.0 & Swagger UI)

Design-first OpenAPI 3.0 contract and modular Express + TypeScript backend for Customers, Products, and Orders, served with Swagger UI.
##Student Information
** Full Name: Hsu Thant Sin **
** Student Id: b-681103003 **
## Tech Stack
- Node.js, Express, TypeScript
- `swagger-ui-express`, `yamljs`
- Thunder Client / Swagger UI for API verification

## Project Structure
- `openapi.yaml` — OpenAPI 3.0.3 API contract
- `src/types/domain.types.ts` — Shared domain types, stores, and `AppError`
- `src/routes/customers.routes.ts` — Customer CRUD endpoints
- `src/routes/products.routes.ts` — Product CRUD & category filtering
- `src/routes/orders.routes.ts` — Order creation with `totalPrice` calculation
- `src/index.ts` — Express server & `/api-docs` Swagger UI setup
- `screenshots/` — Verification screenshots (TC-01 to TC-08)

## Setup & Run
1. Install dependencies:
   ```bash
   npm install
   
Start the development server:
Bash
npm run dev 

Open Swagger UI:
http://localhost:3000/api-docs

Build check (without committing dist/):
Bash
npm run build

API Base URL
http://localhost:3000/api/v1

## Verification Test Cases
|TC |              Endpoint   |                       Expected             |                          Screenshot |
|:---|                :---     |         :---                              |                         :---         |
|TC-01|	        'GET /api-docs	'|               Swagger UI loads cleanly	       |    ' screenshots/tc01-swagger-ui.png'|
|TC-02 |       ' GET /api/v1/customers	'|          '200 OK'|	                '   screenshots/tc02-get-customers.png'|
|TC-03  |       'POST /api/v1/customers'|	     '    201 Created' |          '     screenshots/tc03-post-customer.png'|
|TC-04 |      '	PUT /api/v1/customers/1'|     ' 200 OK	'        |          '     screenshots/tc04-put-customer.png'|
|TC-05|      'GET /api/v1/products?category=Peripherals'|	' 200 OK	'|    ' screenshots/tc05-filter-products.png'|
|TC-06	|   ' POST /api/v1/products'|	   '   400 Bad Request	'|             '  screenshots/tc06-invalid-product.png'|
|TC-07|	     ' POST /api/v1/orders'| 	  '   201 Created	'|                 ' screenshots/tc07-order-created.png'|
|TC-08 |     ' POST /api/v1/orders'|  '   404 Not Found  '|              ' screenshots/tc08-order-not-found.png'|
