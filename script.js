var target = Math.floor(Math.random() * 100) + 1;
var guesses = [];
var won = false;

function makeGuess() {
  if (won) return;

  var input = document.getElementById('guess-input');
  var guess = parseInt(input.value);

  if (isNaN(guess) || guess < 1 || guess > 100) return;

  var feedback = document.getElementById('feedback');
  var list = document.getElementById('guesses-list');

  if (guess === target) {
    feedback.textContent = 'Correct! The number was ' + target + '!';
    won = true;
  } else if (guess < target) {
    feedback.textContent = 'Higher';
    var li = document.createElement('li');
    li.textContent = guess + ' (higher)';
    list.appendChild(li);
  } else {
    feedback.textContent = 'Lower';
    var li = document.createElement('li');
    li.textContent = guess + ' (lower)';
    list.appendChild(li);
  }

  input.value = '';
  input.focus();
}

document.getElementById('guess-btn').addEventListener('click', makeGuess);

document.getElementById('guess-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') makeGuess();
});

document.getElementById('reset-btn').addEventListener('click', function() {
  target = Math.floor(Math.random() * 100) + 1;
  guesses = [];
  won = false;
  document.getElementById('feedback').textContent = '';
  document.getElementById('guesses-list').innerHTML = '';
  document.getElementById('guess-input').value = '';
  document.getElementById('guess-input').focus();
});
