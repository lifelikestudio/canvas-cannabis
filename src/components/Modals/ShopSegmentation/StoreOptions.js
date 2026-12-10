// Fills the shop modal's dropdown from the store links in the nav. Those links
// come from the Stores collection in Webflow, so stores are managed in the CMS.

const storeLinkSelector = 'a[data-menu-slug]';
const menuPath = '/cannabis-store-menu/';

// The options typed into Webflow are only a backup for when no store links are
// found. Their values are short names, so map them to their menu slugs.
const backupSlugs = {
  danforth: 'danforth-dispensary',
  liberty: 'liberty-village-dispensary',
  'utopia-lawrence': 'utopia-lawrence-dispensary',
};

export const getMenuSlug = (value) => backupSlugs[value] || value;

const getStores = (root) => {
  const stores = {};
  root.querySelectorAll(storeLinkSelector).forEach((link) => {
    const slug = link.getAttribute('data-menu-slug');
    if (slug) stores[slug] = link.textContent.trim();
  });
  return Object.keys(stores).map((slug) => ({ slug, name: stores[slug] }));
};

const setOptions = ($select, stores) => {
  // Leave the dropdown alone if there's nothing to add or a store is selected
  if (!stores.length || $select.val()) return;
  $select.children('option').slice(1).remove(); // keeps the placeholder
  stores.forEach(({ slug, name }) => {
    $select.append($('<option>').val(slug).text(name));
  });
};

// On a menu page, take that store out of the dropdown
export const removeCurrentStore = ($select) => {
  const currentPath = window.location.pathname.split(menuPath)[1] || '';
  const currentSlug = currentPath.replace(/\/$/, '');
  if (!currentSlug) return;
  $select
    .children('option')
    .filter((i, option) => getMenuSlug(option.value) === currentSlug)
    .remove();
};

const StoreOptions = ($select) => {
  const stores = getStores(document);
  if (stores.length) {
    setOptions($select, stores);
    return;
  }
  // Webflow doesn't allow CMS lists on the 404 and password pages, so their nav
  // has no store links. Use the home page's instead.
  fetch('/')
    .then((response) => response.text())
    .then((html) => {
      const home = new DOMParser().parseFromString(html, 'text/html');
      setOptions($select, getStores(home));
    })
    .catch(() => {}); // the backup options are still there
};

export default StoreOptions;
