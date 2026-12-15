# Meera Tours & Travels — React + Vite website

A responsive React website for Meera Tours & Travels, based on the menu structure and service categories observed on the reference website, but with original Meera branding and no copied business identity, pricing, testimonials, contact information or company claims.

## Included sections
- Home
- About
- Services
- Corporate
- Fleet
- Packages
- Enquiry
- Contact

## WhatsApp
Booking/enquiry forms open WhatsApp to **+91 98987 62323** with the entered trip details pre-filled. The visitor must press Send in WhatsApp.

## Add your own vehicle photo
Upload your own image to `public/Ertiga.jpg`. The homepage hero will use it automatically. If the file is absent, a designed placeholder is shown.

## Run / deploy
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Root directory: `./`

Import this repository into Vercel after uploading the ZIP contents to GitHub.

## Important before publishing
1. Confirm that the listed vehicles are actually available to Meera Tours & Travels.
2. Confirm the services, Pune/Mumbai operating coverage, contact number and package destinations.
3. The site intentionally displays **Contact for price**. It does not reuse the reference company's rates.
4. No customer reviews, years in business, office address, GST details or guarantees have been invented.
5. The website currently sends enquiries through WhatsApp only; it does not store form submissions in a database or send email.


## Single place to update business contact and social links
Edit only `src/businessConfig.js` to change:
- WhatsApp number (digits only, including country code)
- Display phone number
- Instagram profile URL
- Facebook page URL
- Service areas displayed on the site

The header, contact section, booking/enquiry WhatsApp links and footer use these centralized values. Instagram and Facebook links are displayed in the Contact section and footer.
