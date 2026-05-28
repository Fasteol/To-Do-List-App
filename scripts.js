const STORAGE_KEY = 'todo_cards_key';

const inputData = document.getElementById('todo');
const addBtn = document.getElementById('add');
const cardContainer = document.getElementById('card-container');

addBtn.addEventListener("click", function() {
    const titleValue = inputData.value.trim();

    if (titleValue === "") {
        alert("Rencana tidak boleh kosong!");
        return;
    }

    const tanggal = new Date().toLocaleDateString('id-ID');
    const newCard = { title: titleValue, tanggal: tanggal };

    const cards = getCard();
    cards.push(newCard);
    saveCard(cards);

    inputData.value = '';
    renderCard(cards);
});

function getCard() {
    const storedCard = localStorage.getItem(STORAGE_KEY);
    return storedCard ? JSON.parse(storedCard) : [];
}

function saveCard(cards) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

function renderCard(cards) {
    cardContainer.innerHTML = '';

    if (cards.length === 0) {
        cardContainer.innerHTML = `<p style="text-align:center; color: #888;">No data found</p>`;
        return;
    }

    cards.forEach((cardItem, index) => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        
        cardElement.innerHTML = `
            <div>
              <p class="title">${cardItem.title}</p>
              <p class="tanggal">${cardItem.tanggal}</p>
            </div>
            <div class="action">
              <button class="edit" onclick="editCard(${index})">Edit</button>
              <button class="delete" onclick="deleteCard(${index})">Delete</button>
            </div>
        `;
        
        cardContainer.appendChild(cardElement);
    });
}

function deleteCard(index) {
    const cards = getCard();
    cards.splice(index, 1);
    saveCard(cards);
    renderCard(cards);
}

function editCard(index) {
    const cards = getCard();
    const newTitle = prompt("Ubah rencana kamu:", cards[index].title);
    
    if (newTitle !== null && newTitle.trim() !== "") {
        cards[index].title = newTitle.trim();
        saveCard(cards);
        renderCard(cards);
    }
}

function loadCard() {
    const cards = getCard();
    renderCard(cards);
}

loadCard();