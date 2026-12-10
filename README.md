# Sea-Mona studio

A dependency-free website for Sea-Mona. Run `npm start` and open <http://localhost:8000>.

## Adding the maker's media

Put supplied files in an `assets/` folder and update the paths in `site-data.js`:

- `logo`: the Sea-Mona logo. Until supplied, the site uses a text wordmark.
- `heroImage`: a coastal still, also used when reduced motion is requested.
- `heroVideo`: a silent coastal video. It plays only when reduced motion is not requested; the still or illustrated fallback remains underneath.
- `portrait`: a photo of Simona. Until supplied, the story uses an illustration, not a substitute portrait.

The current coastal and sea-glass illustrations are decorative placeholders, not photographs of products. Use the maker's own images when available. Choose natural daylight, true-to-life colours and close details of the work.

## Updating the catalogue

The `products` array in `site-data.js` is intentionally empty: no product records, photographs or current stock were supplied. Add only verified real pieces, for example using this **field template** (replace every value with confirmed information):

```js
{
  id: "unique-id",
  name: "Confirmed item name",
  category: "jewellery", // or "resin"
  status: "available", // or "commission"
  image: "assets/your-product-photo.jpg",
  imageAlt: "Describe the actual piece in the photo",
  description: "Confirmed details about the piece",
  price: "Confirmed price"
}
```

`id`, `name`, `category` and `status` are required; the other fields are optional. Use `available` only for an item confirmed to be in stock now. Use `commission` only for a real previous piece that can be commissioned; it is labelled as an example, not ready-to-ship stock. Remove or change the status of an item as soon as its availability changes. Each available record can be added to the basket once.

The basket saves selections on the visitor's device and opens an email enquiry; it does not reserve stock, accept payment or provide checkout. Confirm the contact email (`hello@sea-mona.com`, from the previous website) before launch, and update it in `index.html` and `site.js` if necessary.
