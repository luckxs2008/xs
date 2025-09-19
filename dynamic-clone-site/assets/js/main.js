// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  
  if (mobileMenuToggle && siteNav) {
    mobileMenuToggle.addEventListener('click', function() {
      siteNav.classList.toggle('active');
      mobileMenuToggle.classList.toggle('active');
    });
  }
  
  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      siteNav.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
    });
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', function(event) {
    if (!siteNav.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
      siteNav.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
    }
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('load', function() {
    this.style.opacity = '1';
  });
  
  // Set initial opacity for loading effect
  img.style.opacity = '0';
  img.style.transition = 'opacity 0.3s ease';
});

// Add copy button for code blocks
document.querySelectorAll('pre code').forEach(block => {
  const pre = block.parentElement;
  const button = document.createElement('button');
  button.className = 'copy-button';
  button.textContent = '复制';
  button.style.cssText = `
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: #3498db;
    color: white;
    border: none;
    padding: 0.3rem 0.6rem;
    border-radius: 3px;
    cursor: pointer;
    font-size: 0.8rem;
    opacity: 0;
    transition: opacity 0.2s;
  `;
  
  pre.style.position = 'relative';
  pre.appendChild(button);
  
  pre.addEventListener('mouseenter', () => {
    button.style.opacity = '1';
  });
  
  pre.addEventListener('mouseleave', () => {
    button.style.opacity = '0';
  });
  
  button.addEventListener('click', () => {
    navigator.clipboard.writeText(block.textContent).then(() => {
      button.textContent = '已复制!';
      setTimeout(() => {
        button.textContent = '复制';
      }, 2000);
    });
  });
});

// Add table of contents for long posts
function generateTOC() {
  const content = document.querySelector('.post-content');
  if (!content) return;
  
  const headings = content.querySelectorAll('h1, h2, h3, h4, h5, h6');
  if (headings.length < 3) return;
  
  const toc = document.createElement('div');
  toc.className = 'table-of-contents';
  toc.innerHTML = '<h3>目录</h3><ul></ul>';
  
  const tocList = toc.querySelector('ul');
  
  headings.forEach((heading, index) => {
    const id = `heading-${index}`;
    heading.id = id;
    
    const li = document.createElement('li');
    li.className = `toc-${heading.tagName.toLowerCase()}`;
    
    const a = document.createElement('a');
    a.href = `#${id}`;
    a.textContent = heading.textContent;
    
    li.appendChild(a);
    tocList.appendChild(li);
  });
  
  content.insertBefore(toc, content.firstChild);
}

// Initialize TOC
document.addEventListener('DOMContentLoaded', generateTOC);

// Add CSS for TOC
const tocStyles = `
.table-of-contents {
  background: #f8f9fa;
  border: 1px solid #e1e5e9;
  border-radius: 6px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.table-of-contents h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.table-of-contents ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.table-of-contents li {
  margin-bottom: 0.5rem;
}

.table-of-contents a {
  color: #666;
  text-decoration: none;
  transition: color 0.2s;
}

.table-of-contents a:hover {
  color: #3498db;
}

.toc-h1 { margin-left: 0; }
.toc-h2 { margin-left: 1rem; }
.toc-h3 { margin-left: 2rem; }
.toc-h4 { margin-left: 3rem; }
.toc-h5 { margin-left: 4rem; }
.toc-h6 { margin-left: 5rem; }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = tocStyles;
document.head.appendChild(styleSheet);
