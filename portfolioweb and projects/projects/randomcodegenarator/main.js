const quotes = [
  "“The best way to get started is to quit talking and begin doing.” – Walt Disney",
  "“Don’t let yesterday take up too much of today.” – Will Rogers",
  "“It’s not whether you get knocked down, it’s whether you get up.” – Vince Lombardi",
  "“Success is not in what you have, but who you are.” – Bo Bennett",
  "“Your time is limited, so don’t waste it living someone else’s life.” – Steve Jobs",
  "“Believe you can and you’re halfway there.” – Theodore RooseveltBelieve you can and you’re halfway there.” – Theodore RooseveltBelieve you can and you’re halfway there.” – Theodore RooseveltBelieve you can and you’re halfway there.” – Theodore Roosevelt",
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const btn = document.getElementById("btn");

function autoQuote() {
  const quoteIndex = Math.floor(Math.random() * 6);
  console.log(quoteIndex);
  quote.textContent = quotes[quoteIndex];
}

btn.addEventListener("click", autoQuote);

autoQuote();
