const toggleBtn = document.getElementById("toggleBtn");
const journeyBoard = document.getElementById("journeyBoard");
const topOne = document.getElementById("top-one");
const jBoard = document.getElementById("jBoard-Heading");
const others = document.getElementById("others");

toggleBtn.addEventListener("click", function () {
    journeyBoard.classList.toggle("active");

    // Rotate arrow for better UX
    if (journeyBoard.classList.contains("active")) {
        toggleBtn.textContent = "⬅";
        toggleBtn.style.left = "220px";
        toggleBtn.style.backgroundColor = "white";
        toggleBtn.style.color = "black";
        topOne.style.marginLeft = "75px";
        others.style.marginLeft = "85px";
        jBoard.style.marginLeft = "50px";
        jBoard.style.marginBottom = "20px";
        jBoard.style.backgroundColor = "black";
        jBoard.style.padding = "10px";
        jBoard.style.borderRadius = "8px 8px 0px 0px";
        jBoard.style.color = "white";
        jBoard.style.height = "30px";
        jBoard.style.width = "246px";
        jBoard.style.top = "0px";
        jBoard.style.paddingLeft = "14px";
        jBoard.style.paddingTop = "5px";
        jBoard.style.marginTop = "0px";
        journeyBoard.style.paddingBottom = "120px";
    } else {
        toggleBtn.textContent = "➜";
        toggleBtn.style.left = "8px";
    }
});