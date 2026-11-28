function showMessage() {
  const name = document.getElementById("nameInput").value;
  const msg = document.getElementById("welcomeMsg");
  if (name.trim() === "") {
    msg.textContent = "أهلاً بيك في موقعنا";
  } else {
    msg.textContent = "أهلاً بيك يا " + name + " في موقعنا";
  }
}

function changeColor() {
  document.body.style.background = "#dbeafe";
  setTimeout(() => { document.body.style.background = "#eef2f7"; }, 1000);
}

const toggleBtn = document.getElementById("toggleBtn");
const moreInfo = document.getElementById("moreInfo");
toggleBtn.addEventListener("click", () => {
  if (moreInfo.style.display === "none") {
    moreInfo.style.display = "block";
    toggleBtn.textContent = "إخفاء التفاصيل";
  } else {
    moreInfo.style.display = "none";
    toggleBtn.textContent = "عرض التفاصيل";
  }
});
