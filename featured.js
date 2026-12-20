(function () {
  var dataEl = document.getElementById("featured-archive");
  var featured = document.getElementById("featured");
  var prevBtn = document.querySelector("[data-featured-prev]");
  var nextBtn = document.querySelector("[data-featured-next]");
  if (!dataEl || !featured || !prevBtn || !nextBtn) {
    return;
  }

  var data;
  try {
    data = JSON.parse(dataEl.textContent);
  } catch (err) {
    return;
  }

  var order = Array.isArray(data.order) ? data.order : [];
  var posts = data.posts || {};
  if (!order.length || !data.latest || !posts[data.latest]) {
    nextBtn.hidden = true;
    return;
  }

  var history = [];
  var cursor = -1;
  var current = data.latest;

  function articleEl() {
    return document.getElementById("featured-post");
  }

  function render(date, focusHeading) {
    var post = posts[date];
    var article = articleEl();
    if (!post || !article) {
      return;
    }
    article.outerHTML = post.html;
    article = articleEl();
    prevBtn.hidden = history.length === 0;
    nextBtn.hidden = false;
    if (!focusHeading || !article) {
      return;
    }
    var heading = article.querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    var top = featured.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.35) {
      featured.scrollIntoView({ block: "start" });
    }
  }

  nextBtn.addEventListener("click", function () {
    history.push(current);
    cursor = (cursor + 1) % order.length;
    current = order[cursor];
    render(current, true);
  });

  prevBtn.addEventListener("click", function () {
    if (!history.length) {
      return;
    }
    current = history.pop();
    cursor = current === data.latest ? -1 : order.indexOf(current);
    render(current, true);
  });
})();
