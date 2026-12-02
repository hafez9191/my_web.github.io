"use strict";

const Lab = (() => {
  const format = new Intl.NumberFormat("fa-IR");
  const prefix = "zaban-lab.v1.";

  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(prefix + key));
    } catch {
      return null;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(prefix + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }

  function focusHeading(container) {
    const heading = container.querySelector("h2, h3");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    }
  }

  const homeTest = document.querySelector("#home-test");
  if (homeTest && read("test-progress")) {
    homeTest.innerHTML = 'ادامهٔ آزمون <span aria-hidden="true">←</span>';
  }

  return { read, write, shuffle, focusHeading, number: value => format.format(value) };
})();
