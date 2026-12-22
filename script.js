let zoom = 1;
let angle = 0;

function zoomIn() {
    zoom += 0.1;
    updateImage();
}

function zoomOut() {
    zoom -= 0.1;

    if (zoom < 0.5) {
        zoom = 0.5;
    }

    updateImage();
}

function rotateImage() {
    angle += 90;
    updateImage();
}

function resetImage() {
    zoom = 1;
    angle = 0;
    updateImage();
}

function updateImage() {
    document.getElementById("myImage")
    .style.transform =
    `scale(${zoom}) rotate(${angle}deg)`;
}