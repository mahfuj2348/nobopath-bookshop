# Nobopath Bookshop

Nobopath Bookshop is a Bengali online bookstore with a responsive storefront and a role-based commerce administration panel.

## Live website

- Storefront: https://nobopathbookshop.com
- Admin: https://nobopathbookshop.com/admin/

## Highlights

- Bengali book and stationery catalogue
- Category, author and publisher filtering
- Cart, guest checkout and order tracking
- Responsive animated product-detail experience
- PHP/MySQL commerce API
- Order, inventory, customer and courier management
- Superadmin, manager and staff roles
- Approval workflow for destructive actions and courier dispatch
- Admin activity trail, presence and team messaging
- Pathao courier integration

## Project structure

```text
app/                 React/Next storefront source
backend/api/         PHP/MySQL API and installer
backend/admin/       Administration interface
public/              Public images and branding
db/ and drizzle/     Optional local schema tooling
worker/              Vinext/Cloudflare worker entry
```

## Local frontend development

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Build and validate:

```bash
npm run build
npm test
```

## Backend setup

1. Copy `backend/api/config.example.php` to `backend/api/config.php`.
2. Enter the MySQL connection values only on the server.
3. Run `backend/api/install.php` once to create the schema.
4. Delete or restrict the installer after setup.
5. Point the storefront API requests to the deployed `/api/` directory.

Never commit `config.php`, `.env` files, database exports, access tokens or production backups.

## Roles and approvals

- `super_admin`: full control and permission-request review.
- `manager` / `staff`: routine catalogue and order work.
- Delete and courier-dispatch actions require Superadmin approval for non-superadmin users.

## Deployment

The production system uses PHP/MySQL hosting. GitHub Pages publishes a project landing page and links to the production storefront; it does not execute the PHP backend.

## License

Proprietary project. All rights reserved by Nobopath Bookshop.
