// ============================================
// Blog Search and Filter Functionality
// ============================================

let currentFilter = 'all';
let currentSearchTerm = '';
let currentSort = 'newest';

const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');
const blogsGrid = document.getElementById('blogsGrid');
const blogsCount = document.getElementById('blogsCount');
const noResults = document.getElementById('noResults');

// ============================================
// Filter Functions
// ============================================

function filterBlogs() {
    let filtered = blogs;

    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(blog => blog.category === currentFilter);
    }

    // Apply search filter
    if (currentSearchTerm) {
        const searchLower = currentSearchTerm.toLowerCase();
        filtered = filtered.filter(blog => 
            blog.title.toLowerCase().includes(searchLower) ||
            blog.excerpt.toLowerCase().includes(searchLower) ||
            blog.tags.some(tag => tag.toLowerCase().includes(searchLower))
        );
    }

    // Apply sorting
    filtered = sortBlogs(filtered, currentSort);

    return filtered;
}

function sortBlogs(blogsToSort, sortType) {
    const blogsCopy = [...blogsToSort];

    switch(sortType) {
        case 'newest':
            return blogsCopy.sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'oldest':
            return blogsCopy.sort((a, b) => new Date(a.date) - new Date(b.date));
        case 'title':
            return blogsCopy.sort((a, b) => a.title.localeCompare(b.title));
        default:
            return blogsCopy;
    }
}

function renderBlogsList(blogsToRender) {
    blogsGrid.innerHTML = '';

    if (blogsToRender.length === 0) {
        blogsGrid.style.display = 'none';
        noResults.style.display = 'block';
        blogsCount.textContent = '';
        return;
    }

    blogsGrid.style.display = 'grid';
    noResults.style.display = 'none';

    // Update count
    const countText = blogsToRender.length === 1 
        ? '1 article found' 
        : `${blogsToRender.length} articles found`;
    blogsCount.textContent = countText;

    blogsToRender.forEach(blog => {
        const card = document.createElement('div');
        card.className = 'blog-card';
        
        const date = new Date(blog.date);
        const formattedDate = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });

        card.innerHTML = `
            <div class="blog-card-image">${blog.image}</div>
            <div class="blog-card-content">
                <div class="blog-card-date">${formattedDate}</div>
                <h3>${blog.title}</h3>
                <p>${blog.excerpt}</p>
                <div class="blog-card-tags">
                    ${blog.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <a href="#" class="blog-card-read-more">Read More →</a>
            </div>
        `;

        blogsGrid.appendChild(card);
    });
}

function updateBlogDisplay() {
    const filtered = filterBlogs();
    renderBlogsList(filtered);
}

// ============================================
// Event Listeners
// ============================================

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        currentSearchTerm = e.target.value;
        updateBlogDisplay();
    });
}

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            // Update filter
            currentFilter = button.dataset.filter;
            updateBlogDisplay();
        });
    });
}

if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        updateBlogDisplay();
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateBlogDisplay();
});
