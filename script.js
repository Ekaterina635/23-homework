//1
function countdown(seconds) {
  function tick() {
    if (seconds > 0) {
      console.log(`Осталось: ${seconds} сек.`);
      seconds--;
      setTimeout(tick, 1000);
    } else {
      console.log("Время вышло!");
    }
  }
  tick();
}
countdown(5);

//2
function waterReminder() {
  setInterval(() => {
    console.log("Не забудь выпить воды!");
  }, 30 * 60 * 1000); 
}
waterReminder();

//3
let intervalId = null;

    document.getElementById("startBtn").addEventListener("click", () => {
      const delay = Number(document.getElementById("delay").value);
      const text = document.getElementById("message").value;

      if (intervalId === null) {
        intervalId = setInterval(() => {
          console.log(text);
        }, delay);
        console.log("⏳ Запущено!");
      } else {
        clearInterval(intervalId);
        intervalId = null;
        console.log("⛔ Остановлено!");
      }
    });