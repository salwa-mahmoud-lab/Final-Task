document.getElementById("welcomeBtn").addEventListener("click", function() {
  alert("أهلاً بيك في موقعنا");
});

document.getElementById("colorBtn").addEventListener("click", function() {
  document.body.style.background = "#dbeafe";
  setTimeout(function() {
    document.body.style.background = "#eef2f7";
  }, 1000);
});

document.getElementById("toggleBtn").addEventListener("click", function() {
  var moreInfo = document.getElementById("moreInfo");
  if (moreInfo.style.display === "none") {
    moreInfo.style.display = "block";
    this.textContent = "إخفاء التفاصيل";
  } else {
    moreInfo.style.display = "none";
    this.textContent = "عرض التفاصيل";
  }
});
