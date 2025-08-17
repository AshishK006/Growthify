function toggleBox(element) {
    element.classList.toggle("selected");
}

function continueToDashboard() {
    let selectedOptions = [];
    
    // Get all selected boxes
    const selectedBoxes = document.querySelectorAll(".box.selected");
    selectedBoxes.forEach(box => {
        selectedOptions.push(box.getAttribute('data-option'));
    });

    // Save selected options to localStorage
    localStorage.setItem("selectedOptions", JSON.stringify(selectedOptions));

    // Redirect to the dashboard page
    window.location.href = "dashboard.html"; // Modify this to the actual path of your dashboard page
}

