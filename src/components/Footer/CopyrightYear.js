const footerCopyrightEl = document.getElementById('copyright-year');
const currentDate = new Date();
let currentYear = currentDate.getFullYear();

const CopyrightYear = () => {
  if (footerCopyrightEl) footerCopyrightEl.innerHTML = currentYear;
};

export default CopyrightYear;
