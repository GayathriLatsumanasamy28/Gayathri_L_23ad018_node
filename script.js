document.getElementById('ageForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const dob = document.getElementById('dob').value;
  if (!dob) return;

  fetch(`/calculate?dob=${dob}`)
    .then(response => response.text())
    .then(data => {
      document.getElementById('result').innerHTML = data;
    })
    .catch(err => {
      document.getElementById('result').innerHTML = 'Oops! Something went wrong.';
    });
});
