# Card Remove UI Upgrade

A responsive reconstruction of the **CARD REMOVE UI UPGRADE** shown in the supplied 12.33-second video.

## Source video shows
- Heading: **CARD REMOVE UI UPGRADE**
- Subtitle: **HTML · CSS · JS**
- **Basic Card Remove**: product rows with thumbnail, title, price and a small Remove button.
- **Premium Card Remove**: larger product cards with thumbnail, product title, current/struck-through old price, rounded swipe track and a red circular arrow thumb.
- Product examples:
  - Wireless Headphones — $49.99 (old price $79.99)
  - Sport Running Shoes — $69.99 (old price $89.99)
- A dark toast after removal with an Undo action and short countdown.
- HTML, CSS and JavaScript code preview panels.

## Implemented interactions
- Basic Remove buttons remove their corresponding product row.
- Premium cards support pointer/touch drag on the circular arrow thumb.
- Dragging at least 78% of the track removes the card; a short swipe snaps back.
- Keyboard activation of the swipe thumb removes the card for accessibility.
- Removal toast displays a 3-second Undo action.
- Undo restores the removed card in its original product order.
- Empty-list message appears when all cards in a list are removed.
- Local product thumbnails are cropped from the supplied video; no external image service is required.
- Responsive mobile and desktop styling.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
card-remove-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── images/
│   ├── wireless-headphones.jpg
│   └── sport-running-shoes.jpg
└── README.md
```

## Source fidelity
The video visibly demonstrates a simple Remove button and a premium swipe-to-remove interaction. Its JavaScript preview includes pointer events (`pointerdown`, `pointermove`, `pointerup`), drag state, and a swipe threshold check. The reconstruction follows that interaction pattern. The tiny code panels do not allow a reliable line-by-line transcription of the entire original source; this is a complete runnable reconstruction, not a byte-for-byte copy. Product removal is local demo state and is not connected to a real cart or backend.
