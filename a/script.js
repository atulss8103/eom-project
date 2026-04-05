// Loader -> Show content after 3 sec
setTimeout(() => {
  document.getElementById("loader").style.display = "none";
  document.getElementById("content").classList.remove("hidden");
}, 3000);

const btn = document.getElementById("btn");
const countdownEl = document.getElementById("countdown");
const messageEl = document.getElementById("message");

btn.addEventListener("click", () => {
  btn.style.display = "none";
  countdownEl.classList.remove("hidden");

  let count = 10;
  countdownEl.innerText = count;

  let timer = setInterval(() => {
    count--;
    countdownEl.innerText = count;

    if (count === 0) {
      clearInterval(timer);

      countdownEl.innerText = "😐";

      setTimeout(() => {
        messageEl.classList.remove("hidden");
        messageEl.innerText = "Nothing happened… just wasting your time 😂";

        setTimeout(() => {
          messageEl.innerText = "Wait more… something will come 😈";
        }, 3000);
      }, 1000);
    }
  }, 1000);
});
