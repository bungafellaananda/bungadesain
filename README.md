# BStar Sleepwear — Website Starter v2

A responsive storefront starter for GitHub Pages. Files are separated into `index.html`, `style.css`, and `script.js`.

## Included
- Sparkling welcome intro with skip/continue and session memory
- Responsive navigation and mobile menu
- Home, Shop, New Arrivals, Lookbook, Fabric Notes, Testimonials, Journal, Newsletter, FAQ, Contact and footer sections
- Product grid with category filters, sorting and search
- Product detail modal with size selection
- Shopping bag and wishlist saved in localStorage
- WhatsApp order message builder
- Responsive layout and reduced-motion support

## Before publishing
1. Open `script.js` and set `WHATSAPP_NUMBER` to your real WhatsApp number in international format, without `+` or spaces. Example: `6281234567890`.
2. Replace the demo product names, prices, descriptions and images in the `products` array with your actual catalog.
3. Replace sample testimonials with verified customer reviews.
4. Connect the newsletter form to a mailing-list provider if you want to collect email addresses. It is currently demo-only.
5. Update Instagram/TikTok links in the footer.
6. Check image licensing and replace remote Unsplash image URLs with your own product photography where possible.

## Publish to GitHub Pages
1. Download and extract this ZIP.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the root of your GitHub repository.
3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for the Pages deployment to finish and open your published URL.

No build step is required. This is a front-end starter; checkout does not process payments. Orders are composed into a WhatsApp message for manual confirmation.
