// ================================
// TAB SYSTEM FOR OUR CORE SECTION
// ================================
function switchTab(evt, tabId) {
    // Hide all tab contents
    const tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove("active");
    }
    
    // Remove active class from all buttons
    const tabButtons = document.getElementsByClassName("tab-button");
    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove("active");
    }
    
    // Show current tab and mark button as active
    const currentTab = document.getElementById(tabId);
    if (currentTab) {
        currentTab.classList.add("active");
    }
    
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add("active");
    }
}

// Set first tab as active on page load
window.addEventListener('DOMContentLoaded', function() {
    const firstTab = document.getElementById('tab1');
    const firstButton = document.querySelector('.tab-button');
    
    if (firstTab) {
        firstTab.classList.add('active');
    }
    
    if (firstButton) {
        firstButton.classList.add('active');
    }
});