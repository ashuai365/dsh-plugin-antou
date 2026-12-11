/* 案头 · 一键切换风格
   每个页面顶部已有一小段内联脚本，在首次绘制前把保存的主题写回 <html data-theme>。
   这里负责点击与选中态：用事件委托，组件后插入也能生效；选择存进 localStorage，翻页后保持。 */
(function () {
  var KEY = "antou-theme";
  var root = document.documentElement;

  function sync() {
    var current = root.getAttribute("data-theme");
    var dots = document.querySelectorAll("[data-theme-pick]");
    for (var i = 0; i < dots.length; i++) {
      var on = dots[i].getAttribute("data-theme-pick") === current;
      dots[i].classList.toggle("is-active", on);
      dots[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function apply(theme) {
    if (!theme) return;
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch (e) {
      /* 隐私模式或 file:// 下存不了，本次页面仍然生效 */
    }
    sync();
  }

  try {
    var saved = localStorage.getItem(KEY);
    if (saved) apply(saved);
  } catch (e) {
    /* 读不到就用标记里的默认主题 */
  }

  sync();
  window.addEventListener("load", sync);

  document.addEventListener("click", function (event) {
    var el = event.target;
    var pick = el && el.closest ? el.closest("[data-theme-pick]") : null;
    if (!pick) return;
    event.preventDefault();
    apply(pick.getAttribute("data-theme-pick"));
  });
})();
