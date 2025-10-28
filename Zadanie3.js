
let points = parseInt(prompt("Podaj liczbę punktów (0–100):"));

if (isNaN(points) || points < 0 || points > 100) {
  console.log("Błąd: Liczba punktów musi być w zakresie 0–100.");
} else {
  let grade;
  let missingMessage = "";

  if (points >= 90) {
    grade = "Celujący";
  } else if (points >= 75) {
    grade = "Bardzo dobry";
    missingMessage = ` Do celującego brakuje Ci ${90 - points} punktów.`;
  } else if (points >= 60) {
    grade = "Dobry";
    missingMessage = ` Do bardzo dobrego brakuje Ci ${75 - points} punktów.`;
  } else if (points >= 50) {
    grade = "Dostateczny";
    missingMessage = ` Do dobrego brakuje Ci ${60 - points} punktów.`;
  } else {
    grade = "Niedostateczny";
    missingMessage = ` Do dostatecznego brakuje Ci ${50 - points} punktów.`;
  }

  console.log(`Zdobyłeś ${points} punktów. Twoja ocena: ${grade}.${missingMessage}`);
}
