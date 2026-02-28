let sceneNumber = 1;

let flowerImage = document.getElementById("flowerImage");
let caption = document.getElementById("caption");
let advanceButton = document.getElementById("advanceButton");
let endMessage = document.getElementById("endMessage");

function advanceScene(){
    if(sceneNumber === 1) {
        flowerImage.src = "images/flower2.jpg";
        caption.textContent = "You wander into the deeper parts of the garden which contains pretty butterflies and bring pink flowers.";
        sceneNumber++;
    }

    else if (sceneNumber === 2){
        flowerImage.src = "images/flower3.jpg";
        caption.textContent = "Now you are at the bueatiful part of the garden filled with blue flowers";
        sceneNumber++;
}

    else if (sceneNumber === 3) {
        endMessage.classList.remove("hidden");
        advanceButton.disabled = true;
    }
}

advanceButton.addEventListener("click", advanceScene);