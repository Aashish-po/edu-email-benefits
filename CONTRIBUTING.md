# <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M18 11c-1.5 0-2.7-1.3-3-2.8"/><path d="M6 11c1.5 0 2.7-1.3 3-2.8"/><path d="M13 11h.01"/><path d="M11 11h.01"/><path d="M15 11h.01"/><path d="M9 11h.01"/><path d="M17 16c-3 0-5.5 1.5-6 4"/><path d="M7 16c.5-2.5 3-4 6-4"/><path d="M10 17h4"/></svg> Contributing to .edu Email Benefits Hub

Thank you for helping keep this guide current and comprehensive! This document explains how to contribute.

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg> Table of Contents

- [Before You Start](#-before-you-start)
- [Adding a New Benefit](#-adding-a-new-benefit)
- [Adding a New Category](#-adding-a-new-category)
- [Reporting Issues](#-reporting-issues)
- [Updating Existing Benefits](#-updating-existing-benefits)
- [Pull Request Process](#-pull-request-process)
- [Code of Conduct](#-code-of-conduct)

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><polyline points="20 6 9 17 4 12"/></svg> Before You Start

### Have you tested the benefit?

**This is mandatory.** Before submitting:

1. **Sign up with a `.edu` email address** (yours or a test account)
2. **Complete the verification process** end-to-end
3. **Confirm the benefit works** as described
4. **Note the verification time** — instant, 24 hours, etc.
5. **Take a screenshot** (optional but helpful) for verification disputes

### Is the benefit already listed?

Search the README for the service name. If it exists, check if it needs updating rather than adding duplicates.

### Does the benefit belong to student deals, or is it something else?

This repository focuses on **benefits verified using a `.edu` email address**.

**In scope:**

- Tools offering free/discounted access to `.edu` email holders
- Services with automatic `.edu` verification
- Benefits unlocked via GitHub Education Pack (uses `.edu` verification)

**Out of scope:**

- Discounts requiring SheerID or student ID photo uploads (unless `.edu` is also accepted)
- Hardware retailer discounts (Apple, Dell, etc.) — these are in the main Student Deals Hub
- Non-verified student discounts or rumours
- Expired benefits

### README generation workflow

`README.md` is generated from `scripts/generate-readme.js` using `data/benefits.json` as the source of truth. After updating the JSON, run:

```bash
node scripts/generate-readme.js
```

The script applies category grouping, renders benefit type badges, escapes special characters, and writes `README.md`. Do not hand-edit `README.md` as the final source.

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M12 5v14"/><path d="M5 12h14"/><circle cx="12" cy="12" r="10"/></svg> Adding a New Benefit

### Step 1: Update the source data

Benefits are stored in `data/benefits.json`. Edit the JSON to add or update entries.

Each entry must include:

| Field | Example | Notes |
| --- | --- | --- |
| **name** | JetBrains All IDEs | Official brand name |
| **category** | Software & Development | One of the 7 canonical categories |
| **type** | free | `free`, `discount`, or `credits` |
| **desc** | Every professional IDE in one licence | 1–2 sentences explaining student value |
| **verification** | `.edu` email or Student Pack | How students claim it |
| **link** | <https://www.jetbrains.com/community/education/> | Direct official student signup page |
| **tags** | ["free", "software"] | Inferred tags used for filtering |
| **source** | csv | `csv` |

### Step 2: Regenerate the README

After updating `data/benefits.json`, run:

```bash
node scripts/generate-readme.js
```

This regenerates `README.md` with the updated catalog.

### Step 3: Verify the Generated Card Format

**Markdown card format (auto-generated):**

```markdown
- **[Service Name](direct-link)** <span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600;">FREE</span>: Description of what the student gets.
  - Verification: `.edu` email or Student Pack
  - [Claim ServiceName →](direct-link)
```

**Formatting rules:**

- Use `- **[Service Name](link)**` for the service title
- Badge colors: green = `free`, yellow = `discount`, purple = `credits`
- Keep descriptions under 120 characters — one to two sentences max
- CTA text includes the service name for clarity (e.g., `Claim JetBrains IDEs →`)
- The generator handles all spacing and separators automatically

### Step 4: Submit a PR

See [Pull Request Process](#-pull-request-process) below.

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M12 5v14"/><path d="M5 12h14"/><circle cx="12" cy="12" r="10"/></svg> Adding a New Category

**When to propose a new category:**

- You have 3+ related benefits that don't fit existing categories
- The category is broad enough for future contributions
- Example: "Open Source Tools" (for free, open-source utilities specific to students)

**How to propose:**

1. **Open an Issue first** (don't submit a PR yet)
   - Title: `[Proposal] New Category: [Category Name]`
   - Describe why it's needed
   - List the 3+ benefits that would fit

2. **Maintainers will review** and either approve or suggest modifications

3. **Once approved:** Add the category to `scripts/generate-readme.js` in `categoryOrder` and `categoryIcons`, then regenerate the README.

4. **Submit a PR** with your changes.

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M12 22V12"/></svg> Reporting Issues

Found a benefit that **no longer works** or **has incorrect information**?

### Option 1: Issue (for discussion)

Open a GitHub Issue with:

- **Title:** `[Issue] ServiceName: benefit expired / incorrect info`
- **Description:** What's wrong and when you tested it
- **Example:** "JetBrains free license is now only 1 year, not lifetime"

### Option 2: PR (for quick fixes)

If you know the fix:

1. Edit `data/benefits.json` directly
2. Regenerate the README with `node scripts/generate-readme.js`
3. Title your PR: `fix: ServiceName verification method / benefit changed`
4. Describe the change in the PR description

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> Updating Existing Benefits

**Common updates:**

- Verification method changed (e.g., from SheerID to `.edu` auto-verify)
- Benefit tier changed (e.g., free → discounted)
- Expiration date changed (e.g., 1 year → 2 years)
- Benefit removed or service discontinued

### How to update

1. **Locate the benefit** in `data/benefits.json`
2. **Edit the entry** with new information
3. **Regenerate the README** with `node scripts/generate-readme.js`
4. **Note the change in your PR description**

**Example PR:**

```markdown
Fix: Updated Spotify Premium Student verification

- Changed from SheerID to `.edu` email auto-verify
- Benefit remains 50% OFF (~$5.99/month)
- Verified working on 2025-04-01
```

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg> Pull Request Process

### 1. Fork and clone

```bash
git clone https://github.com/yourusername/edu-email-benefits.git
cd edu-email-benefits
```

### 2. Create a feature branch

Use a descriptive branch name:

```bash
# For adding a benefit
git checkout -b add/figma-benefit

# For fixing an issue
git checkout -b fix/jetbrains-expired

# For updating a category
git checkout -b update/cloud-services

# For new categories
git checkout -b feature/new-category-gaming
```

### 3. Make your changes

Edit `data/benefits.json` with your new benefit(s), then regenerate the README:

```bash
node scripts/generate-readme.js
```

**Before committing, verify:**

- [ ] Benefit is verified (tested with `.edu` email)
- [ ] Link is correct and goes to student signup page
- [ ] Description is concise and clear
- [ ] Formatting matches existing entries in the generated README
- [ ] Badge color matches benefit type (green = free, yellow = discount, purple = credits)
- [ ] CTA text includes the service name (e.g., `Claim ServiceName →`)

### 4. Commit with a clear message

```bash
# Good commit messages:
git commit -m "add: Figma Professional with .edu auto-verify"
git commit -m "fix: Update JetBrains verification method to .edu email"
git commit -m "update: Adobe CC discount now 65% off"

# Avoid:
# ❌ "update"
# ❌ "fixed stuff"
# ❌ "changes"
```

### 5. Push and open a PR

```bash
git push origin add/figma-benefit
```

Then open a PR on GitHub with:

**Title:** Clear, one-line description

```
Add: Figma Professional .edu email benefit
```

**Description:** More details

```markdown
- Verified benefit is currently active (tested April 1, 2025)
- Figma Professional is FREE for `.edu` email holders
- Verification is instant
- Added to "Design & Creative Tools" section
```

### 6. Respond to feedback

Maintainers may request:

- More details on verification
- Formatting changes
- Evidence (screenshot, link verification)
- Tests with your `.edu` email

Please respond within 7 days. Stale PRs may be closed.

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg> Checklist Before Submitting

- [ ] I have tested this benefit myself with a `.edu` email
- [ ] The benefit is currently active (not expired)
- [ ] The link goes directly to the student signup page
- [ ] The description is 1–2 sentences, under 120 characters
- [ ] The verification method is accurate
- [ ] I have updated `data/benefits.json` and run `node scripts/generate-readme.js`
- [ ] The generated README entry looks correct
- [ ] The badge color matches the benefit type (green = free, yellow = discount, purple = credits)
- [ ] The CTA text includes the service name
- [ ] I've searched for duplicates (not already in the list)
- [ ] My commit message is clear and descriptive

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> What Makes a Good Contribution

<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><polyline points="20 6 9 17 4 12"/></svg> **Good contributions:**

- Service is widely used by students (not obscure)
- Benefit is substantial (e.g., free, 50%+ discount, significant credits)
- Verification is documented and works
- Belongs in one of the 7 categories (or proposes a valid new one)
- Evidence provided (screenshot, tested link)

 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>  **Contributions we'll likely reject:**

- Rumoured benefits ("I heard GitHub gives...") without verification
- Expired or no-longer-active benefits
- Duplicate entries
- Benefits not aligned with `.edu` email verification
- Low-value discounts (e.g., 5% off)
- Spam or promotional links
- Services unrelated to student workflow

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c1.26-1.5 5-2 5-2"/><path d="M15 12a3 3 0 0 0-3-3h-2a9 9 0 0 0-4 7.19V21"/></svg> Speeding Up Your PR

**To get merged faster:**

1. **Test thoroughly** — save a screenshot of successful `.edu` verification
2. **Propose one benefit per PR** — avoid bundling unrelated changes
3. **Check for duplicates** — search the README before proposing
4. **Use the exact template** — match formatting to existing entries
5. **Link to the student signup page** — not the homepage or pricing page

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg> FAQ

### Q: Can I add a benefit I heard about but haven't tested?

**A:** No. Please test it yourself first with a `.edu` email. We only list verified, currently-active benefits.

### Q: How long until my PR is reviewed?

**A:** Usually 3–7 days. Maintainers are volunteers. If it's been longer, feel free to comment with a gentle ping.

### Q: Can I update multiple benefits in one PR?

**A:** If they're related (e.g., all Cloud Services updates), yes. Otherwise, keep PRs focused on one change.

### Q: What if a service is region-locked (e.g., US only)?

**A:** Add a note like: `(US colleges only)` or `(UK/EU verified)` in the description or verification column.

### Q: How do I know if a `.edu` email works in my country?

**A:** The service will tell you during signup. If it's rejected, the benefit likely isn't available in your region.

### Q: Can I request a benefit be added if I can't test it?

**A:** Open an issue instead. Title it `[Request] ServiceName student benefit`. Maintainers may investigate or ask for more details.

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7"/><path d="M22 13l-6 5-6-5"/></svg> Code of Conduct

By contributing, you agree to:

- **Be respectful** — treat other contributors with kindness
- **Be honest** — only propose benefits you've verified
- **Be helpful** — improve others' contributions with constructive feedback
- **Be inclusive** — consider students worldwide (region-locked benefits are fine, just note them)
- **No spam** — no promotional links, self-promotion, or commercial advertising

**Zero tolerance:** Harassment, discrimination, or bad faith contributions will result in a permanent ban.

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><path d="M21 10l-9-5-9 5"/><path d="M3 10l9 5 9-5"/></svg> Contributors

Thanks to these amazing students and developers for keeping this guide current:

- [Aashish Poudel](https://github.com/Aashish-po) — Founder, maintainer
- You? Submit your first PR! <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-left: 4px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>

---

## <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Questions or suggestions?

- **Open an issue** for bugs or feature requests
- **Start a discussion** for general questions
- **Email the maintainers** for sensitive topics

---

<p align="center">
  Every contribution helps thousands of students unlock free tools &nbsp;·&nbsp;
  Thank you! <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-left: 4px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><path d="M21 10l-9-5-9 5"/><path d="M3 10l9 5 9-5"/></svg>
</p>
