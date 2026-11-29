// DECLARE LAUNCH BUTTONS

const gme1 = document.getElementById('pd-gme1')
const gme2 = document.getElementById('pd-gme2')
const gme3 = document.getElementById('pd-gme3')
const gme4 = document.getElementById('pd-gme4')
const gme5 = document.getElementById('pd-gme5')
const gme6 = document.getElementById('pd-gme6')

const cse1 = document.getElementById('pd-cse1')
const cse2 = document.getElementById('pd-cse2')
const cse3 = document.getElementById('pd-cse3')

const cbl1 = document.getElementById('pd-cbl1')
const cbl2 = document.getElementById('pd-cbl2')
const cbl3 = document.getElementById('pd-cbl3')
const cbl4 = document.getElementById('pd-cbl4')
const cbl5 = document.getElementById('pd-cbl5')
const cbl6 = document.getElementById('pd-cbl6')

// LOCATE DIALOG

const pd = document.getElementById('pd-dialog')

// LOCATE DIALOG ELEMENTS (using var since data can be changed)

var title = document.getElementById('productTitle')
var img = document.getElementById('productImage')
var desc = document.getElementById('productDescription')
var price = document.getElementById('productPrice')

// LOCATE DIALOG BUTTONS
const buyBtn = document.getElementById('purchase')
const closeBtn = document.getElementById('close')

// ############################
// # ON CLICK --> OPEN dialog #
// ############################

// ============
// GAME SECTION
// ============

gme1.addEventListener('click', () => {

    // Populate Data
    title.textContent = "Pac-Man"
    desc.textContent = "Pac-Man is a retro arcade game played by thousands."
    img.src = "../images/games/P1-PacMan.png"
    img.alt = "Pac-Man Product Image"
    price.textContent = "£9.99"

    // Show the dialog
    pd.showModal();
});

gme2.addEventListener('click', () => {

    // Populate Data
    title.textContent = "Space Invaders"
    desc.textContent = "Space Invaders was an arcade game."
    img.src = "../images/games/P2-SpaceInvaders.png"
    img.alt = "Space Invaders Product Image"
    price.textContent = "£19.99"

    // Show the dialog
    pd.showModal();
});

gme3.addEventListener('click', () => {

    // Populate Data
    title.textContent = "Super Mario Bros"
    desc.textContent = "Super Mario Bros was a platformer game"
    img.src = "../images/games/P3-SuperMarioBros.png"
    img.alt = "Super Mario Bros Product Image"
    price.textContent = "£24.99"

    // Show the dialog
    pd.showModal();
});

gme4.addEventListener('click', () => {

    // Populate Data
    title.textContent = "Sonic the Hedgehog"
    desc.textContent = "Created by SEGA, the game is a platformer game."
    img.src = "../images/games/P4-SonicTheHedgehog.png"
    img.alt = "Sonic the Hedgehog Product Image"
    price.textContent = "£14.99"

    // Show the dialog
    pd.showModal();
});

gme5.addEventListener('click', () => {

    // Populate Data
    title.textContent = "The Legend of Zelda"
    desc.textContent = "Zelda is an adventure game."
    img.src = "../images/games/P5-TheLegendOfZelda.png"
    img.alt = "The Legend of Zelda Product Image"
    price.textContent = "£49.99"

    // Show the dialog
    pd.showModal();
});

gme6.addEventListener('click', () => {

    // Populate Data
    title.textContent = "Final Fantasy"
    desc.textContent = "Final Fantasy is an adventure game"
    img.src = "../images/games/P6-FinalFantasy.png"
    img.alt = "Pac-Man Product Image"
    price.textContent = "£12.99"

    // Show the dialog
    pd.showModal();
});


// ===============
// CONSOLE SECTION
// ===============



cse1.addEventListener('click', () => {

    // Populate Data
    title.textContent = "Nintendo Entertainment System"
    desc.textContent = "Also known as the NES."
    img.src = "../images/consoles/P1-NintendoEntertainmentSystem.png"
    img.alt = "Nintendo Entertainment System Product Image"
    price.textContent = "£79.99"

    // Show the dialog
    pd.showModal();
});

cse2.addEventListener('click', () => {

    // Populate Data
    title.textContent = "Sony Playstation 1"
    desc.textContent = "Also known as PS1."
    img.src = "../images/consoles/P2-SonyPlaystation1.png"
    img.alt = "Playstation 1 Product Image"
    price.textContent = "£149.99"

    // Show the dialog
    pd.showModal();
});

cse3.addEventListener('click', () => {

    // Populate Data
    title.textContent = "Nintendo 64"
    desc.textContent = "Also known as N64."
    img.src = "../images/consoles/P3-Nintendo64.png"
    img.alt = "Nintendo 64 Product Image"
    price.textContent = "£69.99"

    // Show the dialog
    pd.showModal();
});

// ====================
// COLLECTIBLES & MERCH
// ====================

cbl1.addEventListener('click', () => {

    // Populate Data
    title.textContent = "C&M 1"
    desc.textContent = "I ran out of ideas."
    img.src = "../images/collectibles/P1-Placeholder.png"
    img.alt = "C&M 1 Product Image"
    price.textContent = "£10.00"

    // Show the dialog
    pd.showModal();
});

cbl2.addEventListener('click', () => {

    // Populate Data
    title.textContent = "C&M 2"
    desc.textContent = "I ran out of ideas."
    img.src = "../images/collectibles/P2-Placeholder.png"
    img.alt = "C&M 2 Product Image"
    price.textContent = "£10.00"

    // Show the dialog
    pd.showModal();
});

cbl3.addEventListener('click', () => {

    // Populate Data
    title.textContent = "C&M 3"
    desc.textContent = "I ran out of ideas."
    img.src = "../images/collectibles/P3-Placeholder.png"
    img.alt = "C&M 3 Product Image"
    price.textContent = "£10.00"

    // Show the dialog
    pd.showModal();
});

cbl4.addEventListener('click', () => {

    // Populate Data
    title.textContent = "C&M 4"
    desc.textContent = "I ran out of ideas."
    img.src = "../images/collectibles/P4-Placeholder.png"
    img.alt = "C&M 4 Product Image"
    price.textContent = "£10.00"

    // Show the dialog
    pd.showModal();
});

cbl5.addEventListener('click', () => {

    // Populate Data
    title.textContent = "C&M 5"
    desc.textContent = "I ran out of ideas."
    img.src = "../images/collectibles/P5-Placeholder.png"
    img.alt = "C&M 5 Product Image"
    price.textContent = "£10.00"

    // Show the dialog
    pd.showModal();
});

cbl6.addEventListener('click', () => {

    // Populate Data
    title.textContent = "C&M 6"
    desc.textContent = "I ran out of ideas."
    img.src = "../images/collectibles/P6-Placeholder.png"
    img.alt = "C&M 6 Product Image"
    price.textContent = "£10.00"

    // Show the dialog
    pd.showModal();
});









// #######################
// # INTERACTIVE BUTTONS #
// #######################

// BUY BUTTON: ON CLICK --> BUY PRODUCT

buyBtn.addEventListener('click', () => {

    // Insecure - On-device Payment (details can be modified on the client)
    alert(
        "Example Purchase" +
        "\nProduct: " + title.textContent +
        "\nPrice: " + price.textContent 
    )
});

// CLOSE BUTTON: ON CLICK --> CLOSE DIALOG

closeBtn.addEventListener('click', () => {
    pd.close(); // Hide the dialog from the user before clearing info

    // Remove information to prevent POTENTIAL issues for users with slower internet replacing images / data
    title.textContent = "Title"
    desc.textContent = "Description"
    img.src = ""
    img.alt = "Loading Image..."
    price.textContent = "£0.00"
});