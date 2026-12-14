
const rooms = document.querySelector('#rooms');
const messagesContainer = document.querySelector('#messages');
const roomTitle = document.querySelector('#roomTitle');
const messageForm = document.querySelector('#messageForm');
const messageInput = document.querySelector('#messageInput');

const conversations = {
    general: [
        {
            author: 'Thomas',
            content: 'Bonjour tout le monde !',
            date: new Date()
        }
    ],
    entraide: [],
    javascript: [
        {
            author: 'Lucas',
            content: 'Quelqu’un connaît les closures en JavaScript ?',
            date: new Date()
        }
    ],
    nodejs: [],
    stage: []
};

let currentRoom = 'general';

function displayMessages() {
    messagesContainer.innerHTML = '';

    conversations[currentRoom].forEach(message => {
        const element = document.createElement('div');
        element.classList.add('message');

        const author = document.createElement('p');
        author.classList.add('message-author');
        author.textContent = message.author;

        const content = document.createElement('p');
        content.classList.add('message-content');
        content.textContent = message.content;

        const date = document.createElement('span');
        date.classList.add('message-date');
        date.textContent = new Date(message.date).toLocaleString('fr-FR');

        element.append(author, content, date);
        messagesContainer.appendChild(element);
    });

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

rooms.addEventListener('click', event => {
    const room = event.target.closest('li');

    if (!room) return;

    currentRoom = room.dataset.room;

    document.querySelectorAll('#rooms li').forEach(element => {
        element.classList.remove('active');
    });

    room.classList.add('active');
    roomTitle.textContent = room.textContent;

    displayMessages();
});

messageForm.addEventListener('submit', event => {
    event.preventDefault();

    const content = messageInput.value.trim();

    if (!content) return;

    conversations[currentRoom].push({
        author: 'Moi',
        content,
        date: new Date()
    });

    messageInput.value = '';

    displayMessages();
});

displayMessages();
