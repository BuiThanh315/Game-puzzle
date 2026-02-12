const db = {
    1: ["Anh1_1.jpg", "Anh2_1.jpg", "Anh3_1.jpg"],
    2: ["Anh1_2.jpg", "Anh2_2.jpg", "Anh3_2.jpg"],
    3: ["Anh1_3.jpg", "Anh2_3.jpg", "Anh3_3.jpg"]
};

let currentImg = {1:0, 2:0, 3:0};

function changeImage(point) {
    let imgElement = document.getElementById("img" + point);
    currentImg[point] = (currentImg[point] + 1) % db[point].length;
    imgElement.src = db[point][currentImg[point]];
    checkImage()
}
function checkImage() {
    let img1 = document.getElementById("img1").src;
    let img2 = document.getElementById("img2").src;
    let img3 = document.getElementById("img3").src;

    if (img1.includes("Anh1_1.jpg") && img2.includes("Anh1_2.jpg") && img3.includes("Anh1_3.jpg")) {
        alert("Chính xác! Bạn đã ghép đúng bộ ảnh số 1");
    } else if (img1.includes("Anh2_1.jpg") && img2.includes("Anh2_2.jpg") && img3.includes("Anh2_3.jpg")) {
        alert("Chính xác! Bạn đã ghép đúng bộ ảnh số 2");
    }
    else if (img1.includes("Anh3_1.jpg") && img2.includes("Anh3_2.jpg") && img3.includes("Anh3_3.jpg")) {
        alert("Chính xác! Bạn đã ghép đúng bộ ảnh số 3");
    }
}