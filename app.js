"use strict";
let score1 = 0,
  score2 = 0;
let currentScore1 = 0,
  currentScore2 = 0;
let Dice;
let currentplayer = 1;
const displaymsg = function (clss, msg) {
  document.querySelector(clss).textContent = msg;
};
const currentUpdate = function () {
  if (currentplayer === 1) {
    currentScore1 += Dice;
    displaymsg(".current-score1", currentScore1);
  } else {
    currentScore2 += Dice;
    displaymsg(".current-score2", currentScore2);
  }
};
const diceRolled = function () {
  displaymsg(
    "span",
    `Player${currentplayer} rolled a ${Dice}! Continue Rolling...`,
  );
};
const scoreCheck = function(score){
    if (score >= 100) {
      displaymsg(
        "span",
        `Player${currentplayer} has won the game!
                Press NEW GAME to replay!!`,
      );
    } else {
        displaymsg("span",`Player${currentplayer} has hold his current score! It's Player${currentplayer === 1 ? 2 : 1}'s turn !`)
      currentplayer = currentplayer === 1 ? 2 : 1;
}}
document.querySelector(".Roll-Dice").addEventListener("click", function () {
  Dice = Math.trunc(Math.random() * 6 + 1);
  switch (Dice) {
    case 1:
      document.querySelector("img").src = "./images/dice-1.png";
      currentplayer = currentplayer === 1 ? 2 : 1;
      displaymsg(
        "span",
        `Player${currentplayer === 1 ? 2 : 1} rolled a 1.It's Player${currentplayer}'s Turn!`,
      );
      break;
    case 2:
      document.querySelector("img").src = "./images/dice-2.png";
      currentUpdate();
      diceRolled();
      break;
    case 3:
      document.querySelector("img").src = "./images/dice-3.png";
      currentUpdate();
      diceRolled();
      break;
    case 4:
      document.querySelector("img").src = "./images/dice-4.png";
      currentUpdate();
      diceRolled();
      break;
    case 5:
      document.querySelector("img").src = "./images/dice-5.png";
      currentUpdate();
      diceRolled();
      break;
    case 6:
      document.querySelector("img").src = "./images/dice-6.png";
      currentUpdate();
      diceRolled();
      break;
  }
});
document.querySelector(".New-Game").addEventListener("click", function () {
  currentScore1 = 0;
  currentScore2 = 0;
  currentplayer = 1;
  score1 = 0;
  score2 = 0;
  document.querySelector("img").src = "./images/Unknown Dice.jpg";
  displaymsg("span", "Start Rolling ...");
  displaymsg(".current-score1", currentScore1);
  displaymsg(".current-score2", currentScore2);
  displaymsg(".Score1", score1);
  displaymsg(".Score2", score2);

});
document.querySelector(".Hold").addEventListener("click", function () {
  if (currentplayer === 1) {
    score1 += currentScore1;
    currentScore1 = 0;
    displaymsg(".current-score1", currentScore1);
    displaymsg(".Score1", score1);
    scoreCheck(score1);
    }
    else {
        score2 += currentScore2;
    currentScore2 = 0;
    displaymsg(".current-score2", currentScore2);
    displaymsg(".Score2", score2);
    scoreCheck(score2);
    }
  }
);
