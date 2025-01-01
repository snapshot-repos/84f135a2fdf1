require("@testing-library/jest-dom");

test("button is in the document", () => {
  document.body.innerHTML = '<button>Hi</button>';
  const btn = document.querySelector("button");
  expect(btn).toBeInTheDocument();
});
