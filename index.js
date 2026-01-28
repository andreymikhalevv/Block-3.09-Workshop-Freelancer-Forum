/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;
//______________________1______________________<<<<
function makeFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];

  const occupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];

  const rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return { name, occupation, rate };
}
//______________________2______________________<<<<
/**
 * Generates an array of random freelancers.
 * @param {number} numFreelancers - The number of freelancers to generate.
 * @returns {Freelancer[]} An array of freelancer objects.
 */

const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);

/** What this does
• Creates an array with 100 “slots”
• Calls makeFreelancer() once for each slot
• Returns the full array of freelancer objects   */

console.log(freelancers);
//______________________3______________________<<<<
/**
 * Calculates the average rate of an array of freelancers.*/

function getAverageRate(freelancers) {
  const total = freelancers.reduce((sum, freelancer) => {
    return sum + freelancer.rate;
  }, 0);

  return total / freelancers.length;
}
console.log("Average rate:", getAverageRate(freelancers));
//______________________4______________________<<<<
//Use that function to initialize a state variable
// which will store the average rate of all freelancers.
const averageRate = getAverageRate(freelancers);
//______________________5______________________<<<<
//5. Write a component function to represent a single freelancer.
function FreelancerCard(freelancer) {
  const { name, occupation, rate } = freelancer;

  const $card = document.createElement("li");
  $card.classList.add("freelancer");

  $card.innerHTML = `
    <span class="name">${name}</span>
    <span class="occupation">${occupation}</span>
    <span class="rate">$${rate}/hr</span>
  `;

  return $card;
}
//______________________6______________________<<<<
//We’ve already built FreelancerCard, so step 6 is about
//  creating a container component that takes your entire
// freelancers array and turns it into a list of cards.
function FreelancerCards() {
  const $list = document.createElement("ul");
  $list.classList.add("freelancers");

  const $cards = freelancers.map(FreelancerCard);
  $list.replaceChildren(...$cards);

  return $list;
}
//______________________7______________________<<<<
//7. Write a component function to represent the average rate
//  of all freelancers.
function AverageRate() {
  const $avg = document.createElement("p");
  $avg.classList.add("average-rate");
  $avg.textContent = `Average rate: $${averageRate}/hr`;
  return $avg;
}
//______________________8______________________<<<<
//8. Write and call a render function that will mount
// the application onto the document.
function render() {
  const app = document.querySelector("#app");
  app.replaceChildren(AverageRate(), FreelancerCards());
}
render();
