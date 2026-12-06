function Change_d1() {
    let d1 = document.getElementById("d1");
    let b1 = document.getElementById("b1");

    if (getComputedStyle(d1).display != "none") {
        d1.style.display = "none";
        b1.value = "Display";
    } else {
        d1.style.display = "block";
        b1.value = "Hide";
    }
}
function DisplayFood() {
    let div1 = document.getElementById("div1");
    let div2 = document.getElementById("div2");

    if (document.qcm_food.choix[0].checked) {
        div1.style.display = "block";
        div2.style.display = "none";
    } else if (document.qcm_food.choix[1].checked) {
        div1.style.display = "none";
        div2.style.display = "block";
    }
}