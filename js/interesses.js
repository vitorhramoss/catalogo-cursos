const interestInput = document.getElementById('interestInput');
const addBtn = document.getElementById('addBtn');
const tagsContainer = document.getElementById('tagsContainer');

let interests = [];

function renderTags() {
  tagsContainer.innerHTML = '';
  interests.forEach((interest, index) => {
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.textContent = interest;

    const removeBtn = document.createElement('span');
    removeBtn.textContent = '×';
    removeBtn.onclick = () => removeInterest(index);

    tag.appendChild(removeBtn);
    tagsContainer.appendChild(tag);
  });
}


function addInterest() {
  const value = interestInput.value.trim();
  if (value && !interests.includes(value)) {
    interests.push(value);
    interestInput.value = '';
    renderTags();
  }
}


function removeInterest(index) {
  interests.splice(index, 1);
  renderTags();
}

addBtn.addEventListener('click', addInterest);

interestInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addInterest();
});