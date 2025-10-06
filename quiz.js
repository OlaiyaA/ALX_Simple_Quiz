// Define the function
function checkAnswer() {
  // Step 1: Define the correct answer
  const correctAnswer = "4";

  // Step 2: Retrieve the user’s selected answer
  const selectedOption = document.querySelector('input[name="quiz"]:checked');

  // Step 3: Get the feedback element
  const feedback = document.getElementById("feedback");

  // Step 4: Handle case where no option is selected
  if (!selectedOption) {
    feedback.textContent = "Please select an answer before submitting!";
    feedback.style.color = "#dc3545"; // red color for error
    return;
  }

  const userAnswer = selectedOption.value;

  // Step 5: Compare user answer with correct answer
  if (userAnswer === correctAnswer) {
    feedback.textContent = "Correct! Well done.";
    feedback.style.color = "#28a745"; // green color for success
  } else {
    feedback.textContent = "That's incorrect. Try again!";
    feedback.style.color = "#dc3545"; // red color for error
  }
}

// Step 6: Add event listener to the submit button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
