document.getElementById("analyzeBtn").addEventListener("click", function() {
  const name = document.getElementById("name").value.trim();
  const studyHours = parseFloat(document.getElementById("studyHours").value);
  const attendance = parseFloat(document.getElementById("attendance").value);
  const examScore = parseFloat(document.getElementById("examScore").value);
  const analysis = document.getElementById("analysis");
  const suggestions = document.getElementById("suggestions");

  if (!name || isNaN(studyHours) || isNaN(attendance) || isNaN(examScore)) {
    analysis.textContent = "⚠️ Please fill in all fields correctly!";
    suggestions.textContent = "";
    return;
  }

  // Simple AI-like performance scoring
  let performanceIndex = (studyHours * 2) + (attendance * 0.3) + (examScore * 0.5);

  let feedback = "";
  let advice = "";

  if (performanceIndex >= 140) {
    feedback = `🌟 Excellent performance, ${name}!`;
    advice = "Keep up the great work! Try to explore advanced topics for deeper understanding.";
  } else if (performanceIndex >= 100) {
    feedback = `👍 Good job, ${name}.`;
    advice = "You are doing well! A little more consistent studying could make you excellent.";
  } else if (performanceIndex >= 70) {
    feedback = `📘 Average performance, ${name}.`;
    advice = "Increase your study hours and review weak topics. Practice more problem-solving.";
  } else {
    feedback = `⚠️ Needs improvement, ${name}.`;
    advice = "Focus on regular study routines and seek guidance from your tutor. Attend more classes.";
  }

  analysis.textContent = feedback;
  suggestions.textContent = "💡 Suggestion: " + advice;
});
