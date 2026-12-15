
const socket = io();

const roomsContainer = document.querySelector('#rooms');
const messagesContainer = document.querySelector('#messages');
const roomTitle = document.querySelector('#roomTitle');

const createRoomForm = document.querySelector('#createRoomForm');
const roomNameInput = document.querySelector('#roomName');
const roomDescriptionInput = document.querySelector('#roomDescription');
const roomFeedback = document.querySelector('#roomFeedback');

const messageForm = document.querySelector('#messageForm');
const messageInput = document.querySelector('#messageInput');

let currentRoom = null;

async function getRooms() {
    try {
        const response = await fetch('/api/rooms');

        if (!response.ok) {
            throw new Error('Impossible de récupérer les salons');
        }

        const rooms = await response.json();

        roomsContainer.innerHTML = '';

        rooms.forEach(room => {
            const li = document.createElement('li');

            li.textContent = room.name;
            li.dataset.room = room.slug;

            roomsContainer.appendChild(li);
        });

        if (rooms.length > 0) {
            const selectedRoom = rooms.find(
                room => room.slug === currentRoom
            ) || rooms[0];

            await selectRoom(selectedRoom);
        } else {
            currentRoom = null;
            roomTitle.textContent = 'Aucun salon disponible';
            messagesContainer.innerHTML = '';
        }

    } catch (error) {
        console.error(error);
    }
}

async function selectRoom(room) {
    currentRoom = room.slug;
    roomTitle.textContent = room.name;

    document.querySelectorAll('#rooms li').forEach(element => {
        element.classList.toggle(
            'active',
            element.dataset.room === currentRoom
        );
    });

    socket.emit('join-room', currentRoom);

    await getMessages();
}

async function getMessages() {
    if (!currentRoom) return;

    try {
        const response = await fetch(
            `/api/rooms/${encodeURIComponent(currentRoom)}/messages`
        );

        if (!response.ok) {
            throw new Error('Impossible de récupérer les messages');
        }

        const result = await response.json();

        displayMessages(result.messages);

    } catch (error) {
        console.error(error);
    }
}

function displayMessages(messages) {
    messagesContainer.innerHTML = '';

    messages.forEach(message => {
        const element = document.createElement('div');
        element.classList.add('message');

        const author = document.createElement('p');
        author.classList.add('message-author');
        author.textContent =
            message.author?.username ?? message.author ?? 'Utilisateur';

        const content = document.createElement('p');
        content.classList.add('message-content');
        content.textContent = message.content;

        const date = document.createElement('span');
        date.classList.add('message-date');
        date.textContent = new Date(message.createdAt).toLocaleString('fr-FR');

        element.append(author, content, date);
        messagesContainer.appendChild(element);
    });

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function appendMessage(message) {
    const element = document.createElement('div');
    element.classList.add('message');

    const author = document.createElement('p');
    author.classList.add('message-author');
    author.textContent =
        message.author?.username ?? message.author ?? 'Utilisateur';

    const content = document.createElement('p');
    content.classList.add('message-content');
    content.textContent = message.content;

    const date = document.createElement('span');
    date.classList.add('message-date');
    date.textContent = new Date(message.createdAt).toLocaleString('fr-FR');

    element.append(author, content, date);
    messagesContainer.appendChild(element);

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

socket.on('new-message', message => {
    if (!currentRoom) return;

    appendMessage(message);
});

roomsContainer.addEventListener('click', event => {
    const roomElement = event.target.closest('li');

    if (!roomElement) return;

    const room = {
        slug: roomElement.dataset.room,
        name: roomElement.textContent
    };

    if (room.slug === currentRoom) return;

    selectRoom(room);
});

createRoomForm.addEventListener('submit', async event => {
    event.preventDefault();

    const name = roomNameInput.value.trim();
    const description = roomDescriptionInput.value.trim();

    if (!name || !description) return;

    try {
        const response = await fetch('/api/rooms/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, description })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Erreur lors de la création');
        }

        roomFeedback.textContent = result.message;
        createRoomForm.reset();

        await getRooms();

    } catch (error) {
        roomFeedback.textContent = error.message;
    }
});

messageForm.addEventListener('submit', async event => {
    event.preventDefault();

    const content = messageInput.value.trim();

    if (!content || !currentRoom) return;

    try {
        const response = await fetch(
            `/api/rooms/${encodeURIComponent(currentRoom)}/messages`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    content,
                    author: 'Enzo'
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Erreur lors de l’envoi');
        }

        messageInput.value = '';

    } catch (error) {
        console.error(error);
    }
});

getRooms();
