function createParagraph() {
    let name = prompt("Be creative, talk about yourself");
    let para = document.createElement("p");
    para.textContent = "Be creative " + name;
    document.body.appendChild(para);
    let Title = document.querySelector("h1");
    Title.textContent = name;
}