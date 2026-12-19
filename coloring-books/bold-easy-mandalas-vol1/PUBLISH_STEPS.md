# Publish "Bold & Easy Mandalas" on Amazon KDP

Files to upload (in this folder):
- `interior.pdf`: the 110 inside pages
- `cover.pdf`: the full cover (back, spine and front)

Amazon only lets the account owner publish, so you do these steps once (about 20 minutes).
After that, Amazon prints each copy when someone buys, ships it, and pays you monthly.

---

## Step 1: Make your KDP account (one time)
1. Go to **kdp.amazon.com** and sign in with your Amazon account.
2. Fill in **Tax information** (your LLC's EIN) and **Getting paid** (your bank).
   Do this yourself, and don't send me screenshots of these pages.

## Step 2: Create the book
Tap **+ Create**, then **Paperback**.

### Page 1: Paperback Details (copy and paste)

**Language:** English

**Book Title:**
```
Bold & Easy Mandalas
```

**Subtitle:**
```
50 Simple, Big & Bold Designs for Relaxation and Stress Relief: A Coloring Book for Adults, Seniors and Beginners
```

**Series:** leave empty for now

**Author:** First name `Mindset`, Last name `Studio`
(This is a pen name. You can change it to your own name if you like.)

**Description:**
```
Relax, one bold shape at a time.

These mandalas are made for calm, not stress. Thick lines and big, open shapes mean no squinting and no tiny spaces, so you can enjoy every page with colored pencils, markers, crayons or gel pens.

Perfect for beginners, seniors, anyone with tired eyes, and everyone who wants a few quiet minutes at the end of the day.

Inside you'll find:
• 50 original mandala designs
• Thick, bold lines and large spaces that are easy to color
• One design per page, with blank backs to stop marker bleed-through
• Big 8.5 x 11 inch pages
• A color test page to try your colors first

Makes a thoughtful gift for parents, grandparents and friends.
```

**Publishing rights:** I own the copyright and I hold the necessary publishing rights.

**Primary audience:** Sexually explicit content: **No**. Reading age: leave empty.

**Primary marketplace:** Amazon.com

**Low-content book / Large-print book:** leave both unchecked

**Categories** (tap "Choose categories", pick up to 3):
1. Crafts, Hobbies & Home → Coloring Books for Grown-Ups → **Mandala**
2. Crafts, Hobbies & Home → Coloring Books for Grown-Ups → **Pattern**
3. Self-Help → **Stress Management**

**Keywords** (one per box):
```
bold and easy coloring book for adults
```
```
big easy coloring book for seniors
```
```
mandala coloring book stress relief
```
```
simple coloring book for adults beginners
```
```
easy coloring book for elderly
```
```
relaxing coloring book for women
```
```
thick line coloring pages for adults
```

**Release date:** Release my book for sale now

**AI content question:** Answer **Yes**. The designs were drawn by a computer program
written with an AI assistant, and the description was written with AI help.
Choose **Images: AI-generated** and **Text: AI-generated**. KDP says this answer is not shown to customers.

Tap **Save and Continue**.

### Page 2: Paperback Content
- **ISBN:** Get a free KDP ISBN
- **Publication date:** leave empty
- **Print options:**
  - Ink and paper type: **Black & white interior with white paper**
  - Trim size: **8.5 x 11 in**
  - Bleed settings: **No Bleed**
  - Paperback cover finish: **Matte**
- **Manuscript:** Upload `interior.pdf`
- **Book cover:** choose **Upload a cover you already have**, then upload `cover.pdf`
- **AI-generated content:** same answer as before
- Tap **Launch Previewer**. Check that the cover lines up and there are no red errors. Then tap **Approve**.

Tap **Save and Continue**.

### Page 3: Paperback Rights & Pricing
- Territories: **All territories (worldwide rights)**
- Primary marketplace: Amazon.com
- **List price:** `9.99` (USD)
  Books priced at $9.99 or more earn a higher royalty rate (60%) than cheaper ones.
  KDP shows your exact royalty under the price, roughly $3.50 per sale.
- Expanded distribution: leave off for now

Tap **Publish Your Paperback Book**.

Amazon reviews it within about 72 hours, and it usually goes live in 1 to 3 days.

---

## After it's live
- Order 1 **author copy** to check the print quality. Authors pay only the printing cost.
- Ask 2 or 3 friends who buy it to leave an honest review. Never pay for reviews.
- Volume 2 (new designs, same style) can be built the same way. Change `seedStart` in `book.json` to `201`.
