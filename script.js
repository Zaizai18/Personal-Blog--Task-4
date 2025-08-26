document.addEventListener('DOMContentLoaded', () => {
  const postsGrid = document.getElementById('posts-grid');
  const filterButtons = document.querySelectorAll('.filters button');
  const searchInput = document.getElementById('searchInput');

  const allPosts = [
    { id: 1, title: 'A Week in Pakistan', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80', description: 'Exploring the serene beauty and rich heritage of northern Pakistan.', date: 'August 14, 2025', category: 'Travel' },
    { id: 2, title: 'Biryani 101', image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80', description: 'Everything you need to know about making the perfect Biryani.', date: 'July 23, 2025', category: 'Food' },
    { id: 3, title: 'Getting Started with Python', image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', description: 'A beginner’s guide to programming in Python.', date: 'April 20, 2025', category: 'Tech' },
    { id: 4, title: 'Exploring the Karakoram Range', image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=400&q=80', description: 'A journey through some of the world’s highest mountains.', date: 'March 17, 2025', category: 'Travel' },
    { id: 5, title: 'Mastering Homemade Naan', image: 'https://plus.unsplash.com/premium_photo-1726790433701-83a46816bc91?q=80&w=1137&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', description: 'How to make soft and fluffy naan bread at home.', date: 'February 15, 2025', category: 'Food' },
    { id: 6, title: 'Building a Weather App', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80', description: 'Step-by-step tutorial on creating a weather app with JavaScript.', date: 'May 20, 2024', category: 'Tech' }
  ];

  let currentCategory = 'All';
  let currentSearchTerm = '';

  function renderPosts() {
    let filteredPosts = allPosts;

    if (currentCategory !== 'All') {
      filteredPosts = filteredPosts.filter(post => post.category === currentCategory);
    }

    if (currentSearchTerm.trim() !== '') {
      filteredPosts = filteredPosts.filter(post =>
        post.title.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
        post.description.toLowerCase().includes(currentSearchTerm.toLowerCase())
      );
    }

    postsGrid.innerHTML = '';

    if (filteredPosts.length === 0) {
      postsGrid.innerHTML = '<p class="no-posts">No posts found.</p>';
      return;
    }

    filteredPosts.forEach(post => {
      const postCard = `
        <div class="post">
          <img src="${post.image}" alt="${post.title}" />
          <div class="post-content">
            <h3>${post.title}</h3>
            <small>${post.date} &bull; ${post.category}</small>
            <p>${post.description}</p>
          </div>
        </div>
      `;
      postsGrid.innerHTML += postCard;
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      renderPosts();
    });
  });

  searchInput.addEventListener('input', e => {
    currentSearchTerm = e.target.value;
    renderPosts();
  });

  renderPosts();
});
