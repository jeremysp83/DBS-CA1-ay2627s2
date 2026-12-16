const { token } = require("morgan")

// TODO: Implement the necessary code for create review functionality
function callFirst() {
  getReviewable()
}

async function getReviewable() {
  //so we wanna send an async request to the backend for a list of all the product names which our dear user can review
  const token = localStorage.getItem(token)
  try {
    const res = await fetch("/api/reviews/retrieve/all", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) {
      allProducts = data.products;
      renderProducts(allProducts);
    } else {
      showError(data.message);
    }
  } catch (err) {
    showError("Failed to load reviewable products. Please try again.");
  }
}

//uh so what was i even planning on doing here i dont really remember but thats ok because i said its ok
// anyway we need to make a form for the creation of a review