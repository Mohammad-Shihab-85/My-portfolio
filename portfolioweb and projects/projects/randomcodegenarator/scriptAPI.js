const quote = document.getElementById("quote");
const author = document.getElementById("author");
const btn = document.getElementById("btn");
const urlAPI = "https://api.api-ninjas.com/v1/quotes";
const keyAPI = "jYwqfqoW/mq32WpycaSzLw==HJH2bq7oJK3HZHu9";

const getQuote = () => {
  fetch(urlAPI, {
    headers: {
      "X-Api-Key": keyAPI,
    },
  })
    .then((data) => data.json())
    .then((item) => {
      quote.textContent = item[0].quote;
      author.textContent = item[0].author;
    })
    .catch((error) => {
      console.log("Error fatching quotes :", error);
    });
};

getQuote();

btn.addEventListener("click", getQuote);
