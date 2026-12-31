// Function to generate random integer within a range
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Function to shuffle an array in place
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Function to handle the "Draw Cards" button click event
function drawCards() {
    const numCards = parseInt(document.getElementById('num-cards').value);
    //const cardContainer = document.getElementById('card-container');   (Not used)

    //Clear the card container
    const card = document.getElementById('card0');
    if (card.src != "--ROOT--assets/img/tarot/card.jpg") {
        resetCards()
    }

    // Retrieve the card data from the JSON
    fetch('--ROOT--assets/js/tarotquestion.json')
        .then(response => response.json())
        .then(data => {
            // Shuffle the card data array
            shuffleArray(data);

            // Draw the specified number of cards
            for (let i = 0; i < numCards; i++) {
                const card = data[i];
                displayCard(card, i);
            }
        })
        .catch(error => console.error('Error:', error));
}

// Funtion to reset the card images ../assets/img/tarot/card.jpg
function resetCards() {    
    for (let i = 0; i < 4; i++) {
        const card = document.getElementById('card' + i);
        const attr = document.getElementById('attr' + i);
        card.src = "--ROOT--assets/img/tarot/card.jpg";
        attr.innerText = "";
    }
}

//Function to change the card image
function displayCard(card, count) {
    const cardImage = document.getElementById('card' + count);
    const cardAttr = document.getElementById('attr' + count);
    cardImage.src = card.cardpic;
    cardImage.alt = card.cardname;
    cardAttr.innerText = card.carddesc;
    //return cardImage;
}


// Event listener for the "Draw Cards" button
const drawCardsButton = document.getElementById('draw-cards-button');
drawCardsButton.addEventListener('click', drawCards);