# University of Lancashire Student Shop (CO1707 Assignment 1)

**Author:** Tashwaar Tamim

**Module:** CO1707 Web Technologies

**GitHub Repository:** https://github.com/TashCodeZ/CO1707-Student-Union-Shop

## Overview
This is a simple e-commerce site, written in HTML5, CSS3 and JS, for the newly rebranded University of Lancashire Students' Union Shop. There are 9 products available, all at a discount. Users can filter the list to show all jumpers, or only those currently in stock. Once selected, details can be viewed for each individual product, and all products added to a cart which remains visible throughout browsing. 

## Project File Structure
- `index.html` - main landing page; contains a short introduction, an MP4 file hosted locally, and one YouTube clip.
- `products.html` - lists up to 3 products side-by-side. User can choose to display all available products or only those in stock. Products can be added to a session-based 'selection'. item.html is excluded from navigation options and only accessed from the product page when clicking a link. 
- `item.html` - displays information about one product, taken from `sessionStorage`. This also has access to the user's cart, stored in `localStorage`.
- `cart.html` - displays contents of user's cart, allowing them to increase or decrease quantities of items, remove individual items, or clear the whole cart. Includes simple check for 'UCLAN10' code to give 10% discount.
- `style.css` - all styles are held externally. Uses colours specified by University of Lancashire, Flexbox and Grid, and includes a @media query for screen widths less than 768px.
- `script.js` - contains functions common to more than one page. Handles toggling of mobile nav menu, generating list of products and applying any filter, moving products into `sessionStorage`, and accessing and updating the cart.
- `assets/` - Local images (`logo_reverse.png`, `jumper1.jpg`-`jumper9.jpg`) and local video (`video.mp4`).

## Running and checking the version control
1. Clone the repo to your local machine:
   `git clone https://github.com/TashCodeZ/CO1707-Student-Union-Shop`
2. Double-click `index.html` to open in your default browser, or open in VS Code and use Live Server.
3. To see changes made at each stage of development, go to the repo on GitHub and look at commits.

## Accessibility & Usability Considerations
- A range of appropriate semantic tags have been used (header, nav, main, section, article, footer) to allow easy identification of areas of each page.
- Colours chosen so that all body text is clearly legible against backgrounds, and against the various 'in stock', 'only a few left' and 'out of stock' labels. Out-of-stock cards are also semi-transparent, to ensure they cannot be identified by colour contrast alone. 
- Appropriate alternative text given to all images. All form elements associated with labels, and the mobile menu toggle labelled with aria-expanded. Focus-visible style applied.

## Validation
- All HTML files checked through https://validator.w3.org/, and CSS file through https://jigsaw.w3.org/css-validator/. No errors returned.

## References & Wider Reading
- Mozilla Developer Network (MDN). *Web Storage API (`localStorage` and `sessionStorage`)*. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
- Mozilla Developer Network (MDN). *CSS Grid Layout and Media Queries*. Available at: https://developer.mozilla.org/en-US/docs/Web/CSS
- W3C Web Accessibility Initiative (WAI). *Web Content Accessibility Guidelines (WCAG) 2.1*. Available at: https://www.w3.org/WAI/standards-guidelines/wcag/
- Make a README. *Make a README Guide*. Available at: https://www.makeareadme.com/