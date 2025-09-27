document.querySelectorAll('.category_nav_list a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default anchor behavior

        const targetId = this.getAttribute('href').substring(1); // Get the target section ID

        if (!window.location.pathname.endsWith('index.html')) {
            // Redirect to index.html with the target ID as a query parameter
            window.location.href = `index.html?target=${targetId}`;
        } else {
            scrollToSection(targetId);
        }
    });
});

// Enhanced smooth scrolling function
function scrollToSection(targetId) {
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
        // Close category menu if open
        const categoryNavList = document.querySelector('.category_nav_list');
        if (categoryNavList && categoryNavList.classList.contains('active')) {
            categoryNavList.classList.remove('active');
        }

        // Close mobile menu if open
        const navLinks = document.querySelector('.nav_links');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }

        // Calculate position with header offset
        const headerHeight = 120; // Adjust based on your header height
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerHeight;

        // Smooth scroll with better timing
        window.scrollTo({
            top: Math.max(0, offsetPosition), // Ensure we don't scroll to negative position
            behavior: 'smooth'
        });

        // Add visual feedback - highlight the target section briefly
        targetElement.style.transition = 'box-shadow 0.3s ease';
        targetElement.style.boxShadow = '0 0 20px rgba(255, 107, 53, 0.5)';
        setTimeout(() => {
            targetElement.style.boxShadow = '';
        }, 2000);
    }
}
// Handle scrolling to the target section if redirected to index.html
window.addEventListener('load', () => {
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get('target');

    if (targetId) {
        // Wait for the page to fully load before scrolling
        setTimeout(() => {
            scrollToSection(targetId);
        }, 500); // Increased delay to ensure menu is loaded
    }
});