const text = "Hover over an image below to display here.";

document.addEventListener("DOMContentLoaded", addTabIndexes);

function upDate(previewPic) {
    const element = document.getElementById("image");
    element.style.backgroundImage = "url('" + previewPic.getAttribute("src") + "')";
    element.innerHTML = previewPic.getAttribute("alt");
    console.log("Preview: " + previewPic.getAttribute("alt"));
}

function unDo() {
    const element = document.getElementById("image");
    element.style.backgroundImage = "";
    element.innerHTML = text;
    console.log("Preview hidden: ");
}

function addTabIndexes() {
    const images = document.querySelectorAll("img");
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        images[i].addEventListener("focus", () => upDate(images[i]));
        images[i].addEventListener("blur", unDo);
    }
}
