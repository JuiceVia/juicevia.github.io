# Josh Bradley — Portfolio Website

A dark-themed, professional static portfolio website for **Josh Bradley** — IT Support Specialist, Geek Squad Consultation and Repair Agent, and home lab enthusiast.

**Live URL:** `https://juicevia.net` (via GitHub Pages + custom domain)

***

## 📁 File Structure

```text
portfolio/
├── index.html            # Home page — hero, skills, featured projects
├── projects.html         # Projects overview — all projects in a card grid
├── project-unraid.html   # Detailed Unraid home lab page
├── about.html            # About me — bio, experience, education, interests
├── contact.html          # Contact page — info + form
├── css/
│   └── style.css         # Dark theme, responsive styles
└── README.md             # This file
```

***

## 🚀 Setup & Deployment

### 1. Push to GitHub under JuiceVia

```bash
# Create a new empty repository on GitHub at https://github.com/JuiceVia/portfolio
# (or use an existing one)

# Clone the repo locally
git clone https://github.com/JuiceVia/portfolio.git
cd portfolio

# Copy all portfolio files into the repo
cp -r /path/to/portfolio/* .

# Stage and commit
git add .
git commit -m "Initial portfolio site"

# Push to GitHub
git push origin main
```

> **Note:** If the repo was created empty on GitHub, you may need to pull first:git pull origin main --allow-unrelated-histories

### 2. Enable GitHub Pages

1. Go to your repository on GitHub: `https://github.com/JuiceVia/portfolio`

1. Click **Settings** → **Pages** (in the left sidebar)

1. Under **Source**, select **Deploy from a branch**

1. Select the `main` branch and `/ (root)` folder

1. Click **Save**

1. Wait 1–2 minutes, then visit `https://juicevia.github.io/portfolio` to verify

### 3. Connect juicevia.net as a Custom Domain

#### Step A: Configure GitHub Pages Custom Domain

1. In your repo, go to **Settings** → **Pages**

1. Under **Custom domain**, type `juicevia.net`

1. Click **Save**

1. Wait for GitHub to verify the domain (may take a few minutes)

1. Check the box **Enforce HTTPS** (once verified)

#### Step B: Add DNS Records to Your Domain Registrar

Log in to your domain registrar (where `juicevia.net` is registered) and add these DNS records:

**For the apex domain (juicevia.net):**

| Type       | Name       | Value                | TTL        |
| ---------- | ---------- | -------------------- | ---------- |
| CNAME      | www        | `juicevia.github.io` | Auto       |

> **Note:** GitHub no longer supports CNAME for apex domains. Instead, use these **A records**:

| Type       | Name       | Value                 | TTL        |
| ---------- | ---------- | --------------------- | ---------- |
| A          | @          | `185.199.108.153`     | Auto       |
| A          | @          | `185.199.109.153`     | Auto       |
| A          | @          | `185.199.110.153`     | Auto       |
| A          | @          | `185.199.111.153`     | Auto       |
| AAAA       | @          | `2606:50c0:8000::153` | Auto       |
| AAAA       | @          | `2606:50c0:8001::153` | Auto       |
| AAAA       | @          | `2606:50c0:8002::153` | Auto       |
| AAAA       | @          | `2606:50c0:8003::153` | Auto       |

**For the www subdomain:**

| Type       | Name       | Value                | TTL        |
| ---------- | ---------- | -------------------- | ---------- |
| CNAME      | www        | `juicevia.github.io` | Auto       |

#### Step C: Create a CNAME File

Create a file named `CNAME` (no extension) in the root of your repo with this content:

```text
juicevia.net
```

Then commit and push:

```bash
echo "juicevia.net" > CNAME
git add CNAME
git commit -m "Add custom domain CNAME"
git push origin main
```

#### Step D: Wait & Verify

* DNS propagation can take up to 48 hours (usually much faster)

* GitHub will show a green checkmark in Settings → Pages when the domain is verified

* HTTPS will be automatically provisioned by GitHub once the domain is verified

***

## 🎨 Customization

* **Colors:** Edit CSS custom properties in `css/style.css` under `:root`

* **Content:** All pages are plain HTML — edit text directly

* **Form:** The contact form uses [FormSubmit.co](https://formsubmit.co/) — update the `action` URL in `contact.html` with your own email if needed

* **Avatar:** Replace the "JB" initials in the hero section with an `<img>` tag pointing to your photo

***

## 📋 Tech Stack

* **HTML5** — Semantic markup

* **CSS3** — Custom properties, Flexbox, Grid, responsive design

* **GitHub Pages** — Static hosting

* **FormSubmit.co** — Contact form backend (no server required)

***

## 📄 License

This portfolio is a personal project. Feel free to use the code as a template for your own portfolio.