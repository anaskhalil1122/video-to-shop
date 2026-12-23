VIDEO-TO-SHOP STARTER — QUICK START

WHAT THIS IS
A simple, responsive product showcase website. Visitors arrive from a video link,
browse products, open product details, and contact the store owner through WhatsApp.
It does not take payments or collect orders yet.

FILES
- index.html   Website structure
- styles.css   Colors, layout, fonts and responsive design
- script.js    Store name, WhatsApp number and product information

BEFORE SHARING THE WEBSITE
1. Open script.js.
2. Change STORE_NAME from VYBE to your store name.
3. Change WHATSAPP_NUMBER to your full international number using digits only.
   Example format: 447700900123 (country code + number, no +, spaces or dashes).
4. Edit the sample products in the products array: name, category, price,
   description and image URL.
5. Save and upload the changed files to GitHub.

PUBLISH WITH CLOUDFLARE PAGES
1. Sign in to Cloudflare.
2. Open Workers & Pages (or Compute > Workers & Pages).
3. Choose Create application > Pages > Connect to Git.
4. Select the GitHub repository containing these three files.
5. For a plain HTML/CSS/JS site, choose no framework / None.
6. Set the build command to blank and the build output directory to / (root).
7. Deploy. Cloudflare will give you a pages.dev website address.

GITHUB UPLOAD
Create a new repository, for example "video-to-shop".
Upload index.html, styles.css, script.js and README.txt into the repository root.
Commit the files, then connect that repository in Cloudflare Pages.

IMPORTANT
- This is a starter/demo with sample products and sample prices. Replace them.
- Add your WhatsApp number before publishing a real store.
- Test every WhatsApp link on your phone.
- Product photos in this demo are remotely hosted sample images. Replace them with
  images you own or have permission to use.
- Prices, stock, shipping and product claims must be checked and updated by the owner.
