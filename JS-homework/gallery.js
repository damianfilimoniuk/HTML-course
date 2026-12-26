const text = "Hover over an image below to display here."

function upDate(previewPic){
    const element = document.getElementById("image");
    element.style.backgroundImage = "url('" + previewPic.getAttribute("src") + "')";
    element.innerHTML = previewPic.getAttribute("alt");
  
	}

	function unDo(){
    const element = document.getElementById("image");
    element.style.backgroundImage = "";
    element.innerHTML = text;
	}