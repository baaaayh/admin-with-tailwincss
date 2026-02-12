const dep2ActiveIndexSet = new Set();

const $depth1 = document.querySelectorAll(".depth1");
const $wrappers = document.querySelectorAll(".depth1 > .item__wrapper");

function renderSidebar() {
  $depth1.forEach((dep1, index) => {
    const isActive = dep2ActiveIndexSet.has(index);
    dep1.classList.toggle("side-bar__category--active", isActive);
  });
}

$wrappers.forEach((wrapper, index) => {
  wrapper.addEventListener("click", () => {
    dep2ActiveIndexSet.has(index)
      ? dep2ActiveIndexSet.delete(index)
      : dep2ActiveIndexSet.add(index);
    renderSidebar();
  });
});

$depth1.forEach((dep1, index) => {
  if (dep1.classList.contains("side-bar__category--current")) {
    dep2ActiveIndexSet.add(index);
  }
});

const desktop = window.matchMedia("(min-width: 1024px)");
const mobile = window.matchMedia("(min-width: 768px)");
const navState = {
  isDesktop: desktop.matches,
  isMobileUp: mobile.matches,
  isClosed: false,
  isHoverOpen: false,
};

function syncViewportState() {
  navState.isDesktop = desktop.matches;
  navState.isMobileUp = mobile.matches;
}

const firstWidth = window.innerWidth;
const $navContainer = document.querySelector(".nav-container");
const $navCallBtn = document.querySelector(".nav-button");
const $contentsView = document.querySelector(".view");
const $dim = document.querySelector(".dim");

function changeNavState() {
  const { isMobileUp, isClosed, isHoverOpen } = navState;

  $navContainer.classList.toggle("nav-container--closed", isClosed);
  $contentsView.classList.toggle("view--wide", isClosed);

  const hoverOpenState = isMobileUp && isClosed && isHoverOpen;
  $navContainer.classList.toggle("nav-container--open", hoverOpenState);
  $contentsView.classList.toggle("view--collapsed", hoverOpenState);
}

$navCallBtn.addEventListener("click", () => {
  navState.isClosed = !navState.isClosed;
  navState.isHoverOpen = false;
  changeNavState();
});

desktop.addEventListener("change", (e) => {
  syncViewportState();
  navState.isClosed = !e.matches;
  navState.isHoverOpen = false;
  changeNavState();
});

mobile.addEventListener("change", (e) => {
  syncViewportState();
  if (e.matches && !navState.isDesktop) navState.isClosed = true;
  changeNavState();
});

$navContainer.addEventListener("mouseover", () => {
  const { isMobileUp, isClosed } = navState;
  const isHoverState = isMobileUp && isClosed;
  if (isHoverState) {
    navState.isHoverOpen = true;
    changeNavState();
  }
});

$navContainer.addEventListener("mouseleave", () => {
  const { isMobileUp, isClosed } = navState;
  const isHoverState = isMobileUp && isClosed;
  if (isHoverState) {
    navState.isHoverOpen = false;
    changeNavState();
  }
});

$dim.addEventListener("click", () => {
  navState.isClosed = true;
  changeNavState();
});

renderSidebar();

function initNavState() {
  syncViewportState();

  // 모바일: 닫힘
  if (!navState.isMobileUp) {
    navState.isClosed = true;
  }
  // 태블릿: 닫힘
  else if (!navState.isDesktop) {
    navState.isClosed = true;
  }
  // 데스크탑: 열림
  else {
    navState.isClosed = false;
  }

  navState.isHoverOpen = false;
  changeNavState();
}

initNavState();
