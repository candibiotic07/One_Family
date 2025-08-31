// Wait for the page to fully load before running our JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Family website JavaScript is ready!');
    
    // Array of family messages that we can cycle through
    const familyMessages = [
        "The Johnson family believes that love and laughter are the best ingredients for a happy home!",
        "Our family motto: 'Together we are stronger, apart we are still family.'",
        "Fun fact: We have family game night every Friday and pizza night every Sunday!",
        "The original description: This is where we'll showcase our favorite family photo!"
    ];
    
    // Array of daily messages
    const dailyMessages = [
        "Today is a great day to call a family member you haven't spoken to in a while! 📞",
        "Remember: Family time is the best time. Make some memories today! 💝",
        "Did you know? Families that eat together stay together! 🍽️",
        "Today's reminder: Take lots of photos - they become tomorrow's treasures! 📸",
        "Family love is a circle that never ends. Spread some joy today! ❤️",
        "Today is perfect for sharing a family story with someone special! 📖"
    ];
    
    // Keep track of which message we're currently showing
    let currentMessageIndex = 0;
    
    // Get references to HTML elements we want to change
    const familyDescription = document.getElementById('family-description');
    const dailyMessage = document.getElementById('daily-message');
    const yearsTogetherSpan = document.getElementById('years-together');
    const familyCountSpan = document.getElementById('family-count');
    const petCountSpan = document.getElementById('pet-count');
    
    // Function to change the family description message
    function changeFamilyMessage() {
        currentMessageIndex = (currentMessageIndex + 1) % familyMessages.length;
        familyDescription.textContent = familyMessages[currentMessageIndex];
        familyDescription.style.color = '#4a7c59';
        
        // Add a little animation effect
        familyDescription.style.transform = 'scale(1.05)';
        setTimeout(() => {
            familyDescription.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Function to show a random fun fact
    function showFunFact() {
        const funFacts = [
            "Our family has visited 12 different states together!",
            "We have over 1,000 family photos in our collection!",
            "Our family tree includes members from 4 different countries!",
            "We've been making the same secret recipe cookies for 3 generations!"
        ];
        
        const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
        familyDescription.textContent = randomFact;
        familyDescription.style.color = '#d2691e';
    }
    
    // Function to reset to the original message
    function resetMessage() {
        currentMessageIndex = 3; // The original message is at index 3
        familyDescription.textContent = familyMessages[currentMessageIndex];
        familyDescription.style.color = '#333';
        familyDescription.style.transform = 'scale(1)';
    }
    
    // Function to show daily message
    function showDailyMessage() {
        const today = new Date();
        const dayIndex = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
        const messageIndex = dayIndex % dailyMessages.length;
        
        dailyMessage.textContent = dailyMessages[messageIndex];
        dailyMessage.style.backgroundColor = '#e8f5e8';
    }
    
    // Function to celebrate years together
    function celebrateYears() {
        const currentYears = parseInt(yearsTogetherSpan.textContent);
        yearsTogetherSpan.textContent = currentYears + " and counting!";
        yearsTogetherSpan.style.color = '#d2691e';
        
        // Reset after 3 seconds
        setTimeout(() => {
            yearsTogetherSpan.textContent = currentYears;
            yearsTogetherSpan.style.color = '#4a7c59';
        }, 3000);
    }
    
    // Function to count family members
    function countMembers() {
        const members = ['Michael', 'Sarah', 'Emma', 'Jake'];
        let count = 0;
        const countInterval = setInterval(() => {
            count++;
            familyCountSpan.textContent = count;
            if (count >= members.length) {
                clearInterval(countInterval);
                familyCountSpan.textContent = members.length + " amazing people!";
                setTimeout(() => {
                    familyCountSpan.textContent = members.length;
                }, 2000);
            }
        }, 500);
    }
    
    // Function to show pet information
    function showPets() {
        const pets = ['Buddy (Golden Retriever)', 'Whiskers (Tabby Cat)'];
        petCountSpan.textContent = pets.join(' & ');
        setTimeout(() => {
            petCountSpan.textContent = '2';
        }, 3000);
    }
    
    // Add event listeners to buttons (this makes buttons respond to clicks)
    document.getElementById('change-message-btn').addEventListener('click', changeFamilyMessage);
    document.getElementById('fun-fact-btn').addEventListener('click', showFunFact);
    document.getElementById('reset-btn').addEventListener('click', resetMessage);
    document.getElementById('daily-message-btn').addEventListener('click', showDailyMessage);
    document.getElementById('celebrate-btn').addEventListener('click', celebrateYears);
    document.getElementById('count-btn').addEventListener('click', countMembers);
    document.getElementById('pet-btn').addEventListener('click', showPets);
    
    console.log('All event listeners added successfully!');
}); 