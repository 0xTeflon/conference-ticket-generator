export function validateTextInputs(textInputs) {
  let isValid = true;

  textInputs.forEach((input) => {
    const hint = input.nextElementSibling;

    if (input.value.trim() === "") {
      input.classList.add("error");
      hint.classList.add("error");
      isValid = false;
    } else {
      input.classList.remove("error");
      hint.classList.remove("error");
    }
  });

  return isValid;
}

export function resetUpload(
  fileInput,
  uploadedImage,
  messageAction,
  fileActions,
  uploadHint
) {
  const defaultUploadIcon = "images/icon-upload.svg";
  const defaultHintHTML =
    '<img src="images/icon-info.svg" alt=""> Upload your photo (JPG or PNG, max size: 500KB).';

  fileInput.value = "";
  uploadedImage.src = defaultUploadIcon;
  messageAction.classList.remove("hide");
  fileActions.classList.remove("show");
  uploadHint.classList.remove("error");
  uploadHint.innerHTML = defaultHintHTML;
}

function displayUploadedImage(file, uploadedImage, messageAction, fileActions) {
  const reader = new FileReader();

  reader.onload = (e) => {
    uploadedImage.src = e.target.result;
    fileActions.classList.add("show");
    messageAction.classList.add("hide");
  };

  reader.readAsDataURL(file);
}

export function validateFile(
  input,
  uploadHint,
  uploadedImage,
  messageAction,
  fileActions
) {
  const file = input.files[0];
  let isValid = true;
  const errorSVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16"><path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round" d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z"/><path fill="#f57261" d="M8.004 10.462V7.596ZM8 5.57v-.042Z"/><path stroke="#f57261" stroke-linecap="round" stroke-linejoin="round" d="M8.004 10.462V7.596M8 5.569v-.042"/></svg>';
  const defaultHintHTML =
    '<img src="images/icon-info.svg" alt=""> Upload your photo (JPG or PNG, max size: 500KB).';

  uploadHint.classList.remove("error");
  uploadHint.innerHTML = defaultHintHTML;

  if (!file) {
    uploadHint.classList.add("error");
    uploadHint.innerHTML = `${errorSVG} Please upload an image.`;
    isValid = false;
  } else {
    const validTypes = ["image/jpeg", "image/png"];
    const maxSize = 500 * 1024;

    if (!validTypes.includes(file.type)) {
      uploadHint.classList.add("error");
      uploadHint.innerHTML = `${errorSVG} Invalid filetype upload a JPG or PNG photo.`;
      input.value = "";
      isValid = false;
    } else if (file.size > maxSize) {
      uploadHint.classList.add("error");
      uploadHint.innerHTML = `${errorSVG} File too large. Please upload a photo under 500kb`;
      input.value = "";
      isValid = false;
    } else {
      displayUploadedImage(file, uploadedImage, messageAction, fileActions);
    }
  }

  return isValid;
}
