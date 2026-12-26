// 1. Add all your future testimonials right here in this list!
const testimonials = [
  {
    text: '"Nakul has been an excellent co-worker throughout the project."',
    author: "~ Nakul",
  },
  {
    text: '"Working with Nakul was a breeze. He writes clean code and solves problems fast."',
    author: "~ Teammate Name",
  },
  {
    text: '"Very dedicated developer with a great eye for detail and data science concepts."',
    author: "~ Mentor Name",
  },
];

// 2. Grab the elements from the HTML
const nextButton = document.getElementById("next-button");
const contentWrapper = document.getElementById("testimonial-content");
const testimonyText = document.querySelector(".testimony");
const testimonyAuthor = document.querySelector(".testimony-author");

// Track which testimonial is currently showing (starts at 0, the first one)
let currentIndex = 0;
let isAnimating = false; // Prevents glitching if someone clicks super fast

// 3. What happens when the Next button is clicked
nextButton.addEventListener("click", () => {
  // Ignore clicks while the animation is already running
  if (isAnimating) return;
  isAnimating = true;

  // Step A: Slide current text out to the left
  contentWrapper.classList.add("slide-out-left");

  // Step B: Wait for the slide-out animation (350ms) to finish
  setTimeout(() => {
    // Move to the next testimonial (loops back to 0 at the end)
    currentIndex = (currentIndex + 1) % testimonials.length;

    // Update the text and author
    testimonyText.textContent = testimonials[currentIndex].text;
    testimonyAuthor.textContent = testimonials[currentIndex].author;

    // Step C: Instantly jump the wrapper to the RIGHT side (invisible)
    contentWrapper.classList.remove("slide-out-left");
    contentWrapper.classList.add("slide-in-right");

    // Step D: Force the browser to register the right-side position, then slide to center
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        contentWrapper.classList.remove("slide-in-right");
        isAnimating = false;
      });
    });
  }, 350); // Matches the 0.35s CSS transition duration
});
