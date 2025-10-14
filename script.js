class Note {
  constructor(title, content) {
    this.title = title;
    this.content = content;
    this.createdAt = new Date().toLocaleString();
  }
}
class NoteManager {
  constructor() {
    this.notes = JSON.parse(localStorage.getItem("notes")) || [];
  }

  add(note) {
    this.notes.push(note);
    this.save();
  }

  delete(title) {
    this.notes = this.notes.filter((n) => n.title !== title);
    this.save();
  }

  save() {
    localStorage.setItem("notes", JSON.stringify(this.notes));
  }

  render(container) {
    container.innerHTML = "";
    this.notes.forEach((note) => {
      const div = document.createElement("div");
      div.className = "note";
      div.innerHTML = `
                    <button class="delete-btn" data-title="${note.title}">Удалить</button>
                    <h3>${note.title}</h3>
                    <small>${note.createdAt}</small>
                    <p>${note.content}</p>
                  `;
      container.appendChild(div);
    });
  }
}
const manager = new NoteManager();
const form = document.getElementById("noteForm");
const notesDiv = document.getElementById("notes");

function updateUI() {
  manager.render(notesDiv);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();
  if (title && content) {
    manager.add(new Note(title, content));
    form.reset();
    updateUI();
  }
});

notesDiv.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const title = e.target.dataset.title;
    manager.delete(title);
    updateUI();
  }
});

updateUI();
