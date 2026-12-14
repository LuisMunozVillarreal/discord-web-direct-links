(() => {
  "use strict";
  function handleClick(event) {
    if (!event.isTrusted || event.defaultPrevented) return;
    if (event.button !== (event.type === "auxclick" ? 1 : 0)) return;
    if (!(event.target instanceof Element)) return;
    const anchor = event.target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement)) return;
    let url;
    try {
      url = new URL(anchor.href);
    } catch {
      return;
    }
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return;
    if (anchor.closest('[aria-disabled="true"]')) return;
    // Keep Discord's in-app navigation without excluding its file and media hosts.
    if (["discord.com", "ptb.discord.com", "canary.discord.com"].includes(url.hostname)
        && /^\/channels(?:\/|$)/.test(url.pathname)) return;
    anchor.relList.add("noopener");
    // Keep the browser's default action, but skip Discord's click handlers.
    event.stopImmediatePropagation();
  }
  window.addEventListener("click", handleClick, true);
  window.addEventListener("auxclick", handleClick, true);
})();
