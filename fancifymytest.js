
function buttonClicked() {
    document.getElementById("ScaleText").style.fontSize = "24pt";
}

function fancyShmancy() {
    document.getElementById("ScaleText").style.fontWeight = "bold";
    document.getElementById("ScaleText").style.color = "blue";
    document.getElementById("ScaleText").style.textDecoration = "underline";
}

function boringBetty() {
    document.getElementById("ScaleText").style.fontWeight = "normal";
    document.getElementById("ScaleText").style.color = "black";
    document.getElementById("ScaleText").style.textDecoration = "none";
}

function moo(){
    // Capitalize ScaleText text area
    let textArea = document.getElementById("ScaleText").value
    let upperText = textArea.toUpperCase();
    let mooText = upperText.split('.').join('-Moo. ');
    document.getElementById("ScaleText").value = mooText;
}