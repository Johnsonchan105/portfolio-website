// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Browser APIs the page needs and jsdom lacks. These are plain functions and
// classes because create-react-app resets jest.fn implementations between tests.
window.matchMedia = (query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => false,
});

// Reports every observed element as on screen, as if the visitor had scrolled
// to it, so FadeInSection reveals its content.
window.IntersectionObserver = class {
  constructor(callback) {
    this.callback = callback;
  }
  observe(target) {
    this.callback([{ target, isIntersecting: true }], this);
  }
  unobserve() {}
  disconnect() {}
};

// Never reports a size, so the react-three-fiber Canvas never creates a WebGL
// context.
window.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
