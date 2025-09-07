document.addEventListener("DOMContentLoaded", () => {
  const postsContainer = document.getElementById("postsContainer");
  let posts = [];

  async function fetchPosts() {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
      posts = await res.json();
      renderPosts(posts);
    } catch (err) {
      postsContainer.innerHTML = "<p>❌ فشل تحميل البوستات</p>";
    }
  }


  function renderPosts(data) {
    postsContainer.innerHTML = "";
    data.forEach((post) => {
      const div = document.createElement("div");
      div.className = "post";
      div.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <button onclick="showComments(${post.id})">💬 Comments</button>
        <button onclick="editPost(${post.id})">✏ Edit</button>
        <button onclick="deletePost(${post.id})">🗑 Delete</button>
      `;
      postsContainer.appendChild(div);
    });
  }


  window.showComments = async function (postId) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
    const comments = await res.json();
    alert(comments.map((c) => `👉 ${c.name}: ${c.body}`).join("\n\n"));
  };


  window.editPost = function (id) {
    const post = posts.find((p) => p.id === id);
    const newTitle = prompt("Edit title:", post.title);
    const newBody = prompt("Edit body:", post.body);
    if (newTitle && newBody) {
      post.title = newTitle;
      post.body = newBody;
      renderPosts(posts);
    }
  };

  window.deletePost = function (id) {
    posts = posts.filter((p) => p.id !== id);
    renderPosts(posts);
  };

  const addBtn = document.createElement("button");
  addBtn.textContent = "➕ Add Post";
  addBtn.onclick = () => {
    const title = prompt("Enter post title:");
    const body = prompt("Enter post body:");
    if (title && body) {
      const newPost = { id: Date.now(), title, body };
      posts.unshift(newPost);
      renderPosts(posts);
    }
  };
  postsContainer.before(addBtn);
  const searchInput = document.createElement("input");
  searchInput.placeholder = "🔎 Search posts...";
  searchInput.oninput = () => {
    const term = searchInput.value.toLowerCase();
    const filtered = posts.filter(
      (p) => p.title.toLowerCase().includes(term) || p.body.toLowerCase().includes(term)
    );
    renderPosts(filtered);
  };
  postsContainer.before(searchInput);

  fetchPosts();
});

