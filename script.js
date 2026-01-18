function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Toggle assignments by week
function toggleAssignments(weekBox) {
    const content = weekBox.querySelector('.assignment-content');
    content.style.display = content.style.display === 'block' ? 'none' : 'block';
}

// Mark task done
function toggleAssignment(box) {
    event.stopPropagation();
    if (box.textContent.trim() === '') {
        box.textContent = '✓';
        box.style.color = "#23a095";
        box.style.fontWeight = "bold";
    } else {
        box.textContent = '';
    }
}

// Notes
const personalNotesContainer = document.getElementById('personalNotesContainer');

function addNote() {
    const input = document.getElementById('newNote');
    if (input.value.trim() === '') return;

    const noteBox = document.createElement('div');
    noteBox.className = 'note-box';
    noteBox.textContent = input.value;

    noteBox.onclick = function () {
        alert('Note: ' + noteBox.textContent);
    };

    personalNotesContainer.appendChild(noteBox);
    input.value = '';
}

// Toggle note content
function toggleContent(box) {
    const content = box.querySelector('.note-content');
    content.style.display = content.style.display === 'block' ? 'none' : 'block';
}

// Accordion
function toggleAccordion(id) {
    const box = document.getElementById(id);
    const icon = document.getElementById(id + "Icon");

    if (box.classList.contains("hidden")) {
        box.classList.remove("hidden");
        icon.textContent = "-";
    } else {
        box.classList.add("hidden");
        icon.textContent = "+";
    }
}