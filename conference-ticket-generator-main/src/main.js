import { validateTextInputs, validateFile, resetUpload } from "./js/form.js";
import { formData, storeAndDisplayFormData } from "./js/ticket.js";

const form = document.getElementById("ticket-form");
const formContent = document.getElementById("form-content");
const displayData = document.getElementById("display-data");

const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("file-input");
const uploadedImage = document.getElementById("uploaded-image");
const messageAction = document.getElementById("message-action");
const fileActions = document.getElementById("file-actions");
const removeImage = document.getElementById("remove-image");
const changeImage = document.getElementById("change-image");
const uploadHint = document.getElementById("upload-hint");

const textInputs = document.querySelectorAll(".required");

dropArea.addEventListener("click", () => {
  fileInput.click();
});

dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
});

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();

  const files = e.dataTransfer.files;
  if (files.length > 0) {
    fileInput.files = files;

    validateFile(
      fileInput,
      uploadHint,
      uploadedImage,
      messageAction,
      fileActions
    );
  }
});

fileInput.addEventListener("change", () => {
  validateFile(
    fileInput,
    uploadHint,
    uploadedImage,
    messageAction,
    fileActions
  );
});

removeImage.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();

  resetUpload(fileInput, uploadedImage, messageAction, fileActions, uploadHint);
});

changeImage.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  fileInput.click();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const isTextValid = validateTextInputs(textInputs);
  const isFileValid = validateFile(
    fileInput,
    uploadHint,
    uploadedImage,
    messageAction,
    fileActions
  );

  if (isTextValid && isFileValid) {
    storeAndDisplayFormData(uploadedImage);

    formContent.classList.add("hide");
    displayData.style.display = "block";
  }
});
