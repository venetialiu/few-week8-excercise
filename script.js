// Handle form submission
document.getElementById('dogForm').addEventListener('submit', function(event) {
  event.preventDefault(); 

  // Get input values
  const breed = document.getElementById('breed').value.trim();
  const name = document.getElementById('name').value.trim();
  const age = document.getElementById('age').value.trim();

  // create a card only if all fields have values
  if (breed && name && age) {
    createDogCard(breed, name, age);

    // Reset form after submission
    document.getElementById('dogForm').reset();
  }
});

function createDogCard(breed, name, age) {
  const container = document.getElementById('dogCardsContainer');

  // Create card elements
  const card = document.createElement('div');
  card.className = 'dog-card';

  const title = document.createElement('h3');
  title.textContent = name;

  const breedEl = document.createElement('p');
  breedEl.textContent = `Breed: ${breed}`;

  const ageEl = document.createElement('p');
  ageEl.textContent = `Age: ${age}`;

  // Append to card
  card.appendChild(title);
  card.appendChild(breedEl);
  card.appendChild(ageEl);

  // Add card to container
  container.appendChild(card);
}
