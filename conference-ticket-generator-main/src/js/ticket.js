export const formData = {
  image: "",
  name: "",
  email: "",
  githubUsername: "",
};

export function storeAndDisplayFormData(uploadedImage) {
  // Get values from input fields based on assumed IDs
  const name = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const githubUsername = document.getElementById("github").value.trim();
  const image = uploadedImage.src;

  formData.image = image;
  formData.name = name;
  formData.email = email;
  formData.githubUsername = githubUsername;

  document.getElementById("header-name").textContent = formData.name;
  document.getElementById("display-name").textContent = formData.name;
  document.getElementById("display-email").textContent = formData.email;
  document.getElementById("display-github").textContent =
    formData.githubUsername;
  document.getElementById("display-image").src = formData.image;
}
