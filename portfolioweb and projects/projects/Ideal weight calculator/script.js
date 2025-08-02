let hight = document.getElementById("input");
let btn = document.getElementById("btn");
let minscore = document.getElementById("minscore");
let maxscore = document.getElementById("maxscore");
let result = document.getElementById("result");
let guide = document.querySelector("p");
let reload = document.getElementById("reload");

btn.addEventListener("click", function () {
  let newHight = parseFloat(hight.value);

  let hightInMetar = newHight * 0.0254;
  console.log(newHight);

  let calculateMinscore = hightInMetar * hightInMetar * 18.5;
  console.log(calculateMinscore);

  let calculateMaxscore = hightInMetar * hightInMetar * 24.9;
  console.log(calculateMaxscore);

  minscore.innerText = calculateMinscore.toFixed(2);

  maxscore.innerText = calculateMaxscore.toFixed(2);

  result.style.display = "block";

  guide.style.display = "none";

  reload.style.display = "block";
});

reload.addEventListener("click", function () {
  location.reload();
});
