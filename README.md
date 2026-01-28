# Freelancer Forum

![Example website with a table of freelancers and a calculated average hourly rate](example.png)
<<<<<<<<<<<<<<<<<**\*\*\*\***\_\_**\*\*\*\***>>>>>>>>>>>>>>>>>>>>>>>>\***\*\*\*\*\***\_\***\*\*\*\*\***>
/\*\*

- @typedef Freelancer
- @property {string} name
- @property {string} occupation
- @property {number} rate
  \*/

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;
**\*\***\_\_\_\_**\*\***<<<<<<<<<<<<<<<<<<\***\*\*\*\*\*\*\***\_\***\*\*\*\*\*\*\***>>>>>>>>>>>>>>>>>>>>>>>

You've been contracted to build an online platform for freelancers to advertise their services. Visitors to this website can find a list of freelancers which includes their names, occupations, and hourly rates. At the top of the website is also a message indicating the average hourly rate of all freelancers.

## Instructions

Write code according to the provided prompts. You are highly encouraged to review previous solutions!

1. Write a function that returns a freelancer object with a randomly generated name, occupation, and rate according to the provided constants.
   //
   function makeFreelancer() {
   const name = NAMES[Math.floor(Math.random() * NAMES.length)];
   //
   • Math.random() → gives a number between 0 and 1
   • Multiply by NAMES.length → scales it to the array size
   • Math.floor() → turns it into a whole number index
   • Use that index to pick a random name
   //
   const occupation =
   OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];

const rate =
Math.floor(Math.random() \* (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
PRICE_RANGE.min;

return { name, occupation, rate };
}
//

2. Initialize a state variable to an array of `NUM_FREELANCERS` freelancer objects.
   //
   Step 2 — Initialize the state variable
   We want an array with 100 freelancer objects, each created by calling makeFreelancer().
   const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);
   What this does
   • Creates an array with 100 “slots”
   • Calls makeFreelancer() once for each slot
   • Returns the full array of freelancer objects
   //
3. Write a function that returns the average rate of all freelancers in state.
4. Use that function to initialize a state variable which will store the average rate of all freelancers.
5. Write a component function to represent a single freelancer.
   //**************\*\***************\_**************\*\***************//
   `function FreelancerCard(freelancer) {`
   You define a component that receives one freelancer object.

---

`const { name, occupation, rate } = freelancer;`
Destructuring:
• Pulls out the three properties
• Makes the rest of the code cleaner

---

`const $card = document.createElement("li");`
Creates a new <li> element in memory.
This will be the container for the freelancer’s info.

---

`$card.classList.add("freelancer");`
Adds a CSS class so you can style it later.

---

`$card.innerHTML = ...`
Fills the <li> with HTML that displays:
• The name
• The occupation
• The rate
Using template strings lets you insert the actual values.

---

`return $card;`
Returns the fully built DOM element so another component can append it to the page.
// 6. Write a component function to represent an array of freelancers.
//**************\*\*\*\***************\_\_\_**************\*\*\*\***************//
`function FreelancerCards() {`
You’re defining a component that will represent all freelancers at once.

---

`const $list = document.createElement("ul");`
Creates a <ul> element in memory.
This will be the container that holds all the individual freelancer cards.

---

`$list.classList.add("freelancers");`
Adds a CSS class so you can style the whole list in your stylesheet.

---

`const $cards = freelancers.map(FreelancerCard);`
This is the key line.

- freelancers is your state array of 100 freelancer objects.
- .map(FreelancerCard) means:
- For each freelancer object, call FreelancerCard(freelancer)
- Each call returns a <li> DOM element
- So $cards becomes an array of DOM nodes:
_________[ <li>...</li>, <li>...</li>, <li>...</li>, ... ]
//
`$list.replaceChildren(...$cards);`
  This inserts all the <li> elements into the <ul>.
- replaceChildren clears the list (if needed)
- ...$cards spreads the array so it becomes:
_________$list.replaceChildren(li1, li2, li3, ...)
  //
  `return $list;`
  Returns the fully assembled <ul> element so your render() function can mount it into the DOM.
  //

7. Write a component function to represent the average rate of all freelancers.
   //**************\*\*\*\***************\_\_\_**************\*\*\*\***************//
   `function AverageRate() {`\***\*\_\_\*\***<<<<--------------------->>>> \***\*\_\*\***Defines a function named AverageRate.
   • It takes no parameters.
   • Its job is to build and return a DOM element that shows the average rate.
   `const $avg = document.createElement("p");`**\_\_\_\_**<<<<<<,------->>>>>> \***\*\_\_\_\*\***Creates a new paragraph (<p>) element in memory.
   • Stores it in the variable $avg.
   • The $ prefix is just a naming style to remind you this variable holds a DOM element, not plain data.

`$avg.classList.add("average-rate");`******\_\_\_\_******<<<<<<<----->>>>>>>
****\_\_\_\_****• Accesses the element’s list of CSS classes via .classList.
• Adds the class name "average-rate" to the <p> element.
• This lets you style it in CSS, e.g. .average-rate { font-weight: bold; }.
`$avg.textContent = `Average rate: $${averageRate}/hr`**\_\_\_**<<<>>>
****\_\_\_\_****Returns the fully prepared <p> element.
• This doesn’t put it on the page by itself—it just hands it back so another part of your code can append it to the DOM.
`return $avg;` 8. Write and call a render function that will mount the application onto the document.

> [!NOTE]
>
> You have a lot of creative freedom as to what the components actually are, as long as they are properly mounted and render all of the necessary information!

> [!WARNING]
>
> If you're thinking about using a `<table>`, be aware that
> you aren't allowed to use "fake" elements in a table!
> So when you render your app, replace a real element with an ID instead of
> replacing a `<Component></Component>`.

> ```js
> $app.innerHTML = `
>    <tbody id="FreelancerRows"></tbody>
> `;
> $app.querySelector("#FreelancerRows").replaceWith(FreelancerRows());
> ```

## Submission

Please submit the link to your public GitHub repository.
