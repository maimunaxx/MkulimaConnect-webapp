document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("articles-container");

  try {
    const res = await fetch("http://localhost:5000/api/articles");
    const articles = await res.json();

    if (!Array.isArray(articles)) {
      throw new Error("Response is not an array");
    }

    if (articles.length === 0) {
      container.innerHTML = "<p>No articles found.</p>";
      return;
    }

    articles.forEach(article => {
      const card = document.createElement("div");
      card.className = "article-card";
      const content = article.description || article.content || article['content:encoded'] || 'No content available';
      card.innerHTML = `
        <h3>${article.title || 'No title'}</h3>
        <p>${content}</p>
        <a href="${article.link || '#'}" target="_blank">Read More</a>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error("Error fetching articles:", err);
    container.innerHTML = "<p>Error loading articles.</p>";
  }
});
