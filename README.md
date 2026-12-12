# Sea-Mona studio

A dependency-free website for Sea-Mona. Run `npm start` and open <http://localhost:8000>.

## Adding the maker's media

- `logo`: the Sea-Mona logo. 
- `heroImage`: a coastal still, also used when reduced motion is requested.
- `heroVideo`: a silent coastal video. It plays only when reduced motion is not requested; the still or illustrated fallback remains underneath.
- `portrait`: a photo of Simona. 


## Updating the catalogue

The `products` array in `site-data.js` contains catalogue entries. 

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

## Archive and journal

`archive.html` is a separate, manually maintained page for past work and studio stories. Its photos do not imply that a piece is currently available. Add verified photographs and captions to the appropriate sea-glass or resin category, replacing the “archive photographs to come” text as needed. Keep product availability and basket listings in `site-data.js` separate from the archive.

Add journal entries as `<article>` elements in the journal section of `archive.html`, using confirmed details and dates only. Commission links on this page also use `hello@sea-mona.com`; update them if the contact address changes.
