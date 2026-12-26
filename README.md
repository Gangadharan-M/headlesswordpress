# DevJournal - Headless WordPress Project Guide

This project is a complete headless WordPress website. WordPress stores the content, while Next.js renders the website.

The project includes:

- A home page
- A searchable and paginated article list
- Individual article pages
- Category pages
- An About page
- A Contact page
- Responsive desktop and mobile styling
- WordPress REST API integration

## 1. How the project works

The website has two separate parts:

1. **WordPress** manages posts, categories, authors, images, and article content.
2. **Next.js** requests that content and displays it as a modern website.

The basic flow is:

```text
WordPress Admin
    -> WordPress REST API
    -> Next.js API routes or server functions
    -> React components and pages
    -> Browser
```

The Next.js application does not connect directly to a WordPress database. It uses WordPress's public REST API.

## 2. Technology used

- **Next.js 14** - application framework and server-side routing
- **React 18** - reusable interface components
- **WordPress REST API** - content source
- **JavaScript/JSX** - application code
- **CSS** - layout and responsive design
- **PropTypes** - runtime checks for page props

## 3. Project structure

```text
headlesswordpress/
|-- .env                    # Local WordPress API URL
|-- .env.example            # Environment variable template
|-- package.json            # Scripts and dependencies
|-- package-lock.json       # Exact dependency versions
|-- components/             # Reusable React components
|   |-- BlogCollection.jsx
|   |-- CategoryGrid.jsx
|   |-- CategoryNavigation.jsx
|   |-- Footer.jsx
|   |-- Header.jsx
|   `-- RandomPost.jsx
|-- lib/
|   |-- wordpress.js         # WordPress REST API requests
|   `-- wordpress-utils.js   # Formatting and data helper functions
|-- pages/
|   |-- _app.jsx             # Global layout and CSS imports
|   |-- index.jsx            # Home page
|   |-- about.jsx            # About page
|   |-- contact.jsx          # Contact page
|   |-- api/
|   |   |-- posts.js         # /api/posts
|   |   `-- categories.js    # /api/categories
|   |-- blogs/
|   |   |-- index.jsx        # /blogs
|   |   `-- [slug].jsx       # /blogs/<post-slug>
|   |-- categories/
|   |   |-- index.jsx        # /categories
|   |   `-- [slug].jsx       # /categories/<category-slug>
|   `-- styles/
|       |-- style.css
|       `-- responsive.css
`-- README.md
```

## 4. Requirements

Install these tools before starting:

- **Node.js 18 or newer**
- **npm** (included with Node.js)
- A working **WordPress installation**
- A local or online web server for WordPress

For local development, WordPress can be installed with:

- Local by Flywheel
- XAMPP
- WAMP
- MAMP
- Docker
- An existing hosting account

The WordPress site must allow REST API requests.

## 5. Prepare WordPress

### 5.1 Install WordPress

1. Install WordPress on your local computer or hosting server.
2. Open the WordPress admin dashboard.
3. Create at least one post.
4. Assign a category to that post.
5. Add a featured image if you want article cards to display images.
6. Publish the post.

The website reads posts and categories from WordPress. Draft posts are not shown by the public REST API.

### 5.2 Confirm the REST API

Open this address in your browser:

```text
http://your-wordpress-site/wp-json/wp/v2/posts
```

You should see JSON containing WordPress posts.

If your WordPress installation uses the `rest_route` query form, this project expects a WordPress base URL such as:

```text
http://localhost/wp-blog
```

The code converts that URL into requests such as:

```text
http://localhost/wp-blog?rest_route=/wp/v2/posts
```

### 5.3 Create useful WordPress content

For the best result:

- Create several published posts
- Create categories such as API, Database, Docker, Kubernetes, Security, SEO, Server, and Web Development
- Add featured images
- Use descriptive post titles
- Use short excerpts
- Use meaningful post slugs
- Use meaningful category slugs

Post slugs are used in URLs:

```text
/blogs/my-first-post
```

Category slugs are used in URLs:

```text
/categories/database
```

## 6. Set up the Next.js project

### 6.1 Open the project folder

Open a terminal in the project root:

```text
C:\headlesswordpress
```

### 6.2 Install dependencies

Run:

```bash
npm install
```

This installs the packages listed in `package.json` and creates or updates `node_modules`.

### 6.3 Configure the WordPress URL

The project uses this environment variable:

```env
WP_API_URL=http://localhost/wp-blog
```

The existing `.env` file is used by Next.js during local development.

For a new environment:

1. Copy `.env.example` to `.env`.
2. Replace the value with your WordPress site URL.
3. Do not add `/wp-json` or `/wp/v2/posts` to the value.

Examples:

```env
WP_API_URL=http://localhost/wp-blog
```

```env
WP_API_URL=https://cms.example.com
```

The value must be the WordPress site root URL. The application adds `rest_route` parameters itself.

The URL must not end with `/` because the code removes trailing slash characters.

### 6.4 Start the development server

Run:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

The development server reloads automatically when source files change.

## 7. Available npm commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run the Next.js lint command |

The lint command requires Next.js lint configuration. If it reports a configuration prompt, complete the prompt before using lint in a team environment.

## 8. Website routes

| URL | Page |
|---|---|
| `/` | Home page |
| `/blogs` | Searchable article list |
| `/blogs/<slug>` | Individual article |
| `/categories` | Category list |
| `/categories/<slug>` | Category article list |
| `/about` | About page |
| `/contact` | Contact page |
| `/api/posts` | Next.js posts API |
| `/api/categories` | Next.js categories API |

The dynamic routes use the WordPress post or category slug.

## 9. Data flow in detail

### 9.1 WordPress helper functions

The file `lib/wordpress.js` contains the WordPress request functions.

It provides:

- `getWordPressApiUrl()` - reads and validates `WP_API_URL`
- `fetchWordPressPostsResponse()` - requests posts with pagination, search, category, and field options
- `fetchWordPressPosts()` - requests posts and adds category data for a single post
- `fetchWordPressCategories()` - requests categories
- `fetchWordPressMedia()` - requests media records

All requests use `cache: 'no-store'`, so the helper always reaches WordPress instead of using a Next.js fetch cache.

### 9.2 Posts API route

The route `pages/api/posts.js` responds to:

```text
/api/posts?page=1&per_page=10
```

It:

1. Accepts only `GET` requests.
2. Reads `page`, `per_page`, `search`, and `categories`.
3. Limits `per_page` to 1-100.
4. Requests matching posts from WordPress.
5. Requests all categories and media.
6. Adds category and featured-media data to each post.
7. Returns posts, total count, and total page count.

If WordPress is unavailable or returns an error, the route responds with HTTP 502.

### 9.3 Categories API route

The route `pages/api/categories.js` responds to:

```text
/api/categories
```

It requests categories from WordPress and returns them as JSON. It also rejects non-GET methods with HTTP 405.

### 9.4 Browser components

The browser uses the Next.js API routes:

- `BlogCollection` calls `/api/posts`
- `CategoryNavigation` calls `/api/categories`
- `RandomPost` calls `/api/posts?page=1&per_page=100`

This keeps WordPress requests on the server side and gives React components a simple JSON API.

## 10. Rendering behavior

This project uses a combination of static generation and client-side loading.

### Static pages

These pages are generated by Next.js:

- `/`
- `/blogs`
- `/about`
- `/contact`

Their article and category lists are loaded in the browser through `/api/posts` and `/api/categories`.

### Incremental Static Regeneration

The category index and dynamic article/category pages use `getStaticProps` with:

```js
revalidate: 60
```

This means Next.js can regenerate the page after 60 seconds when a request arrives. The page is updated without a full deployment.

Dynamic routes use:

```js
fallback: 'blocking'
```

If a new WordPress post or category is requested:

1. Next.js requests that item from WordPress.
2. It generates the page.
3. It returns the page to the browser.
4. It can reuse the generated page for later requests.

## 11. Main components

### `Header`

Displays the site logo and main navigation. It highlights the current route.

### `Footer`

Displays links and the current year.

### `BlogCollection`

Displays article cards and supports:

- Pagination
- Search
- Category filtering
- Loading skeletons
- Empty states
- Error states

Search and pagination values are stored in the browser URL query string.

### `CategoryGrid`

Displays categories as cards or compact chips.

### `CategoryNavigation`

Loads categories from `/api/categories` and displays them with `CategoryGrid`.

### `RandomPost`

Loads up to 100 posts and selects one randomly. The **Show another** button selects another post.

## 12. Formatting helpers

`lib/wordpress-utils.js` provides:

- `decodeHtml()` - decodes common HTML entities
- `htmlToText()` - removes HTML tags and converts content to plain text
- `formatDate()` - formats WordPress dates
- `getFeaturedImage()` - chooses the best available featured image
- `getAuthorName()` - returns the author name or a fallback
- `getCategories()` - extracts category objects from embedded WordPress data

These helpers prevent WordPress HTML from appearing directly in titles and excerpts.

## 13. Styling

Global CSS is imported in `pages/_app.jsx`.

- `pages/styles/style.css` contains the main design
- `pages/styles/responsive.css` contains tablet and mobile rules

The CSS uses:

- CSS variables for colors and shadows
- A centered `.container` class
- Responsive grid layouts
- Mobile navigation rules
- Reusable button, card, and section styles

When changing the design:

1. Edit `style.css` for base styles.
2. Edit `responsive.css` for width-specific behavior.
3. Reuse existing CSS classes when possible.

## 14. Create a production build

Run:

```bash
npm run build
```

The build checks the application and creates the production output.

After a successful build, run:

```bash
npm run start
```

Open:

```text
http://localhost:3000
```

The production server should be started only after `npm run build`.

## 15. Deployment

### 15.1 Deploy to a Next.js host

Popular choices include:

- Vercel
- Netlify
- A Node.js server
- A VPS or cloud server

Set the environment variable on the hosting platform:

```env
WP_API_URL=https://cms.example.com
```

Use the production WordPress URL, not `localhost`.

### 15.2 Build and run on a Node.js server

On the server:

```bash
npm install
npm run build
npm run start
```

Use a process manager such as PM2 if the server must stay running after the terminal closes.

### 15.3 Deployment checklist

Before publishing:

- Set `WP_API_URL` to the production WordPress URL
- Confirm that WordPress REST API requests work over HTTPS
- Confirm that CORS is not blocking browser requests if WordPress is on another domain
- Test posts, categories, search, pagination, and dynamic URLs
- Replace `hello@example.com` in `pages/contact.jsx`
- Add a real contact form or email service if required
- Test on mobile and desktop
- Run `npm run build`
- Confirm that WordPress images are reachable from the frontend

## 16. Add or change content

### Add a post

1. Open WordPress Admin.
2. Go to **Posts > Add New**.
3. Add a title, content, excerpt, category, and featured image.
4. Publish the post.
5. Open `/blogs` in the Next.js website.

The post should appear in the article list. A dynamic article page is generated when `/blogs/<slug>` is requested.

### Add a category

1. Open WordPress Admin.
2. Go to **Posts > Categories**.
3. Add a category name and slug.
4. Assign the category to posts.
5. Open `/categories`.

The category appears only in the category grid if it has posts.

### Change the site title or text

Most visible text is stored directly in JSX files:

- Home page: `pages/index.jsx`
- About page: `pages/about.jsx`
- Contact page: `pages/contact.jsx`
- Header: `components/Header.jsx`
- Footer: `components/Footer.jsx`

Change the JSX text and restart the development server if needed.

## 17. Common problems

### `WP_API_URL is not configured`

The environment variable is missing.

Check:

```env
WP_API_URL=http://localhost/wp-blog
```

Restart `npm run dev` after editing `.env`.

### WordPress posts do not appear

Check:

1. The WordPress site is running.
2. `WP_API_URL` points to the WordPress site root.
3. The WordPress REST API returns JSON.
4. Posts are published.
5. The browser console has no request errors.

Test the REST API directly:

```text
http://your-wordpress-site/wp-json/wp/v2/posts
```

### HTTP 502 from `/api/posts` or `/api/categories`

The Next.js API route could not reach WordPress or WordPress returned an error.

Check:

- The WordPress URL
- Network access
- HTTPS certificates
- WordPress server logs
- WordPress REST API availability

### A dynamic article returns 404

The post slug may not exist or the post may be a draft.

Check:

1. The post is published.
2. The URL slug matches the WordPress post slug.
3. The WordPress REST API includes the post.

### Featured images do not show

Check:

1. The post has a featured image.
2. The media record is available from the WordPress REST API.
3. The image URL is reachable.
4. The media response contains `source_url`.

### The page works locally but not in production

Check the production environment variable:

```env
WP_API_URL=https://cms.example.com
```

Do not use `localhost` on a hosted server. Also confirm that the production WordPress site supports HTTPS and REST API requests.

## 18. Security and content notes

- Never commit real secrets or private credentials.
- `.env` is ignored by Git.
- This project uses the public WordPress REST API.
- The article page renders WordPress HTML with `dangerouslySetInnerHTML`.
- Only use trusted WordPress administrators and trusted content.
- For a public website, restrict WordPress administration and keep WordPress plugins and themes updated.
- The contact page is static and uses `hello@example.com`. Replace it before publishing.

## 19. Suggested development workflow

1. Start WordPress.
2. Create or update posts in WordPress.
3. Add the WordPress URL to `.env`.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.
7. Test posts, categories, search, pagination, and article pages.
8. Change components or CSS as needed.
9. Run `npm run build`.
10. Deploy the production build.

## 20. Quick-start summary

```bash
# 1. Install dependencies
npm install

# 2. Create .env and set:
# WP_API_URL=http://localhost/wp-blog

# 3. Start development
npm run dev

# 4. Open
# http://localhost:3000

# 5. Build for production
npm run build

# 6. Run production server
npm run start
```

This guide describes the current project from WordPress content setup through local development, production build, deployment, customization, and troubleshooting.
