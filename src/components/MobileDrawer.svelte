<script>
  let { active = "", sections = [], customer } = $props();

  let open = $state(false);

  function toggle() {
    open = !open;
  }
  function close() {
    open = false;
  }
  function onKeydown(e) {
    if (e.key === "Escape") open = false;
  }

  // Keep the page from scrolling behind the open drawer.
  $effect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  });
</script>

<svelte:window onkeydown={onKeydown} />

<button type="button" class="burger" aria-label="Menu" aria-expanded={open} onclick={toggle}>
  <span></span><span></span><span></span>
</button>

<div class="drawer-scrim" class:open onclick={close} aria-hidden="true"></div>

<nav class="drawer drawer-panel" class:open aria-label="Menu">
  <div class="drawer-head">
    <span></span>
    <button type="button" class="drawer-close" aria-label="Close menu" onclick={close}>&times;</button>
  </div>
  <div class="drawer-account">
    <span class="avatar">R</span>
    <div>
      <div style="font-weight: 500;">{customer.business}</div>
      <div class="note">{customer.plan} plan &middot; ${customer.planPrice} a month</div>
    </div>
  </div>
  <hr class="divider" style="margin: 0 0 16px;" />
  {#each sections as section, i}
    <div class="side-label" style={i === 0 ? "margin-top: 0;" : ""}>{section.label}</div>
    {#each section.links as link}
      <a class="drawer-link" class:active={active === link.key} href={link.href} onclick={close}>
        {link.label}
      </a>
    {/each}
  {/each}
  <hr class="divider" style="margin: 16px 0;" />
  <a class="drawer-link" href="/settings" onclick={close}>Settings</a>
  <a class="drawer-link" href="/login" onclick={close}>Log out</a>
</nav>

<style>
  /* Scrim fades in; the drawer slides in from the right. Both stay mounted
     so the slide-out animation plays when closing. */
  .drawer-scrim {
    position: fixed;
    inset: 0;
    background: rgba(23, 19, 12, 0.45);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.28s ease;
    z-index: 40;
  }
  .drawer-scrim.open {
    opacity: 1;
    pointer-events: auto;
  }
  .drawer-panel {
    position: fixed;
    top: 0;
    right: 0;
    transform: translateX(102%);
    visibility: hidden;
    transition:
      transform 0.28s ease,
      visibility 0s linear 0.28s;
    z-index: 45;
  }
  .drawer-panel.open {
    transform: translateX(0);
    visibility: visible;
    transition:
      transform 0.28s ease,
      visibility 0s;
  }
  .drawer-account {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-bottom: 16px;
  }
</style>
