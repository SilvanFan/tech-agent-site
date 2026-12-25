const sourceSearch = document.querySelector(".source-search");

if (sourceSearch) {
  const input = sourceSearch.querySelector("#source-query");
  const status = sourceSearch.querySelector("#source-search-status");
  const normalize = (text) => text.normalize("NFKC").toLocaleLowerCase("zh-TW");
  const entries = Array.from(document.querySelectorAll("#source-index li"), (item) => ({
    item,
    text: normalize(`${item.textContent} ${item.dataset.originalTitle}`),
  }));

  function filterSources() {
    const terms = normalize(input.value).trim().split(/\s+/u).filter(Boolean);
    let count = 0;
    for (const { item, text } of entries) {
      const matches = terms.every((term) => text.includes(term));
      item.hidden = !matches;
      if (matches) count += 1;
    }
    status.textContent = terms.length ? (count ? `找到 ${count} 則` : "找不到符合的來源。") : "";
  }

  input.addEventListener("input", (event) => {
    if (!event.isComposing) filterSources();
  });
  input.addEventListener("compositionend", filterSources);
  filterSources();
  sourceSearch.hidden = false;
}

const topicFilter = document.querySelector(".topic-filter");

if (topicFilter) {
  const stories = Array.from(document.querySelectorAll(".story"));
  const research = document.querySelector(".research-watch");

  function filterStories() {
    const topic = topicFilter.querySelector("input:checked").value;
    for (const story of stories) story.hidden = Boolean(topic) && story.dataset.topic !== topic;
    if (research) research.hidden = !research.querySelector(".story:not([hidden])");
  }

  // A link from the source list must always reach its story.
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest("[hidden]")) {
      topicFilter.querySelector('input[value=""]').checked = true;
      filterStories();
      target.scrollIntoView();
    }
  });
  topicFilter.addEventListener("change", filterStories);
  filterStories();
  topicFilter.hidden = false;
}
