// Step 1: Target Lock - Get the button object element 
let magicButton = document.querySelector("#themeBtn");

// Step 2: Wiring - Add the real-time click tracker event listener
magicButton.addEventListener("click", function() {
    
    // Step 3: Action - Modify the global background color structure
    document.body.style.backgroundColor = "cyan";
    
});