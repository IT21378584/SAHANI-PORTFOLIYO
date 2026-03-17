// Tabs and stagger animations
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab-content');

/**
 * Reveal children of a tab
 * @param {string} tabId - ID of tab-content
 * @param {boolean} initial - if true, show immediately
 */
function revealChildren(tabId, initial=false) {
  const activeTab = document.getElementById(tabId);
  const children = activeTab.querySelectorAll('.project-card, .experience');

  children.forEach((child, index) => {
    if(initial){
      child.classList.add('visible'); // show immediately for first load
    } else {
      setTimeout(() => { child.classList.add('visible'); }, index*150); // stagger for tab switch
    }
  });
}

// -------------------------
// Initial load
// -------------------------
const firstActiveTab = document.querySelector('.tab.active').dataset.tab;
document.getElementById(firstActiveTab).classList.add('active');
revealChildren(firstActiveTab, true);

// -------------------------
// Tab click
// -------------------------
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active from all tabs
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Hide all tab contents and children
    contents.forEach(c => {
      c.classList.remove('active');
      c.querySelectorAll('.project-card, .experience').forEach(child => child.classList.remove('visible'));
    });

    // Show clicked tab content
    const activeTabId = tab.dataset.tab;
    const activeTabContent = document.getElementById(activeTabId);
    activeTabContent.classList.add('active');
    revealChildren(activeTabId);
  });
});

// -------------------------
// Scroll reveal for all cards
// -------------------------
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Observe all cards
document.querySelectorAll('.card').forEach(card => observer.observe(card));