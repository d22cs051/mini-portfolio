'use strict';

// ---------------------------------------------------------------------------
// element toggle helper
// ---------------------------------------------------------------------------

const elementToggleFunc = (elem) => elem.classList.toggle('active');


// ---------------------------------------------------------------------------
// sidebar (mobile): contact details collapse/expand
// ---------------------------------------------------------------------------

document.querySelector('[data-sidebar-btn]')?.addEventListener('click', () => {
  elementToggleFunc(document.querySelector('[data-sidebar]'));
});


// ---------------------------------------------------------------------------
// portfolio filter UI: custom select + filter buttons
// note: "data-selecct-value" is the original attribute name and matches index.html
// ---------------------------------------------------------------------------

const select = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-selecct-value]');
const filterBtns = document.querySelectorAll('[data-filter-btn]');
const filterItems = document.querySelectorAll('[data-filter-item]');

const filterFunc = (selectedValue) => {
  filterItems.forEach((item) => {
    if (selectedValue === 'all' || selectedValue === item.dataset.category) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
};

select?.addEventListener('click', function () {
  elementToggleFunc(this);
});

selectItems.forEach((item) => {
  item.addEventListener('click', function () {
    selectValue.textContent = this.textContent;
    elementToggleFunc(select);
    filterFunc(this.textContent.toLowerCase());
  });
});

let lastClickedBtn = filterBtns[0];

filterBtns.forEach((btn) => {
  btn.addEventListener('click', function () {
    selectValue.textContent = this.textContent;
    filterFunc(this.textContent.toLowerCase());

    if (lastClickedBtn) lastClickedBtn.classList.remove('active');
    this.classList.add('active');
    lastClickedBtn = this;
  });
});


// ---------------------------------------------------------------------------
// page navigation: tabbed pages + nav highlight
// ---------------------------------------------------------------------------

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

navigationLinks.forEach((link, index) => {
  link.addEventListener('click', () => {
    const targetPage = link.textContent.trim().toLowerCase();

    pages.forEach((page) => page.classList.toggle('active', page.dataset.page === targetPage));

    navigationLinks.forEach((otherLink, otherIndex) => {
      otherLink.classList.toggle('active', otherIndex === index);
    });

    window.scrollTo(0, 0);
  });
});


// ---------------------------------------------------------------------------
// footer tab shortcuts: delegate to the matching navbar button
// ---------------------------------------------------------------------------

document.querySelectorAll('[data-nav-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.textContent.trim().toLowerCase();

    const match = [...navigationLinks].find(
      (navLink) => navLink.textContent.trim().toLowerCase() === target
    );

    match?.click();
    window.scrollTo(0, 0);
  });
});
