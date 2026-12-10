# Canvas Cannabis: custom code

Custom JavaScript and CSS for [canvascannabis.ca](https://canvascannabis.ca). The site itself is built in Webflow. This repo holds the parts Webflow doesn't handle: the shop modal, age gate, cookie prompt, nav behaviour, daily specials and some page styling.

**Pushing to `master` goes live.** Netlify deploys the `dist` folder to `assets.canvascannabis.ca`, and the live site loads its files from there. It usually takes under a minute.

## Adding or removing a store

Stores are managed in the Webflow CMS. No code changes are needed.

**To add a store:**

1. In the **Stores** collection, create the store.
2. In the **Menus** collection, create its menu with the Dutchie embed code. Give it the short name you want in the nav, without "Canvas", and the same URL as the store.
3. Link them both ways: set **Related Store** on the menu, and **Menu** on the store.
4. Publish the site.

The store then appears in the nav and in the shop modal's dropdown. A store without a menu linked stays out of both, so nobody gets sent to a page that doesn't exist.

**To remove a store:** clear its **Menu** field, or archive or delete its store and menu, then publish. If its pages are gone, add 301 redirects from its old store and menu pages to the stores page. They're in Webflow's site settings, under Publishing.

## How the store list works

1. Both navs have a CMS list of every store that has a menu.
2. Each link in that list has a `data-menu-slug` attribute holding its menu's URL.
3. `StoreOptions.js` reads those links and fills the dropdown. Keep the attribute if you rebuild the nav.

The options typed into the dropdown in Webflow are only a backup, used if the code can't find any store links. They can fall out of date without affecting the site.

### Where things are in Webflow

| Component | Used on |
| --- | --- |
| Main Nav (Light UI) | Most pages, including the store menus |
| Main Nav (Dark UI) | Pages with a full-bleed image at the top |
| Main Nav (Light UI, Static) | 404 and Password pages only |
| Main Footer with Modals | Every page with a footer. Includes the shop modal |

- **404 and Password pages:** Webflow doesn't allow CMS lists on these, so their nav only links to All Stores. The dropdown there gets its stores from the home page.
- **Store menu pages:** these have no footer, so the Menus Template has its own copy of the shop modal. Make modal changes in both places.
- **Copying the store list between navs:** pasting from one nav component to another drops the CMS connections. Build the list on a page, then copy it from there.

## Working on the code

```
src/            Source files, one JS and CSS file per page type
src/components/ The pieces those files import
dist/           Built files. These are what the live site loads
```

Install once:

```bash
npm ci
```

Build after every change, and commit `dist` along with `src`:

```bash
NODE_OPTIONS=--openssl-legacy-provider npm run build
```

The `NODE_OPTIONS` part is needed on Node 17 and newer, because the build tools date from 2021.

The code relies on class names and IDs set in Webflow, such as `#shop-segmentation-select`. Renaming those in Webflow will break the matching feature.

The Webflow staging site also loads its code from `assets.canvascannabis.ca`, so it always runs the live code. Test code changes locally before pushing.

The `staging` branch is an old test from 2021 and isn't used.

## Things set in code

- **Daily specials:** the schedule, wording and images are in `src/components/DailySpecials/DailySpecials.js`.
- **Menu categories:** the links behind each shop button (specials, flower and so on) are in `src/components/Modals/ShopSegmentation/ShopSegmentation.js`.
