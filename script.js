const upload = document.getElementById("upload");
const preview = document.getElementById("preview");

upload.addEventListener("change", function () {
  const file = this.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    preview.src = reader.result;
    preview.style.display = "block";
  };
  reader.readAsDataURL(file);
});

function openChatGPT() {
  window.open("https://chat.openai.com", "_blank");
}
