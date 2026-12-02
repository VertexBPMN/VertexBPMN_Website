// The wiki and this section share the feed published after SDK and CLI verification.
(async function showProductNews() {
  const project = "https://github.com/VertexBPMN/VertexBPMN";
  const feed = "https://raw.githubusercontent.com/wiki/VertexBPMN/VertexBPMN/produktneuigkeiten.json";
  const list = document.getElementById("release-news");
  if (!list) return;

  try {
    const response = await fetch(feed, { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!response.ok) return;
    const releases = await response.json();
    const news = document.createDocumentFragment();
    for (const release of releases.slice(0, 3)) {
      if (!/^v\d+\.\d+\.\d+$/.test(release.tag) || !Array.isArray(release.changes)) continue;
      const article = document.createElement("article");
      const heading = document.createElement("h3");
      const link = document.createElement("a");
      link.href = project + "/releases/tag/" + release.tag;
      link.textContent = "VertexBPMN " + release.tag;
      heading.append(link);
      article.append(heading);
      const changes = document.createElement("ul");
      for (const change of release.changes) {
        if (typeof change?.title !== "string") continue;
        const item = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = change.title;
        item.append(title);
        if (change.description) item.append(" – " + change.description);
        if (typeof change.guide === "string" && change.guide.startsWith(project + "/blob/")) {
          const guide = document.createElement("a");
          guide.href = change.guide;
          guide.textContent = "Anleitung";
          item.append(" ", guide);
        }
        changes.append(item);
      }
      if (changes.childElementCount) {
        article.append(changes);
        news.append(article);
      }
    }
    if (news.childElementCount) list.replaceChildren(news);
  } catch {
    // The static feature description and the release archive remain available offline.
  }
})();
