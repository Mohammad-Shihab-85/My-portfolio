const objQuote = [
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    quote:
      "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    quote:
      "Do not go where the path may lead, go instead where there is no path and leave a trail.",
    author: "Ralph Waldo Emerson",
  },
  {
    quote: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
  },
  {
    quote:
      "Your time is limited, so don’t waste it living someone else’s life.",
    author: "Steve Jobs",
  },
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const btn = document.getElementById("btn");

function autoQuote() {
  const quoteIndex = Math.floor(Math.random() * objQuote.length);
  console.log(quoteIndex);
  quote.textContent = objQuote[quoteIndex].quote;
  author.textContent = objQuote[quoteIndex].author;
}

btn.addEventListener("click", autoQuote);

autoQuote();
