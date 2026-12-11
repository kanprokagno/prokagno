# Migration roadmap

- [x] Inspect the attached source archive safely and identify its pages, data store, and providers.
- [x] Move the app's data model to Lovable Cloud and preserve the contact submission flow.
- [x] Recreate the website pages, navigation, content, assets, and page metadata in TanStack Start.
- [x] Verify routes, contact submission, privacy boundaries, product filters, and automated tests.
- [ ] Import the existing MongoDB records and user export after the owner supplies them.
- [ ] Verify Gmail notification delivery only if the owner later asks to configure credentials.
- [ ] Confirm PNG-compatible social-crawler behavior for the migrated `/api/og` endpoint.
- [ ] Replace the catalog with SouryaPro Board 2.0 listings and connect the Buy now buttons to Razorpay checkout.
