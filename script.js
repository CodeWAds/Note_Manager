class Note {
      constructor(title, content) {
        this.title = title;
        this.content = content;
        this.createdAt = new Date().toLocaleString();
      }
    }
    const manager = new NoteManager();
    const form = document.getElementById('noteForm');
    const notesDiv = document.getElementById('notes');

    function updateUI() {
      manager.render(notesDiv);
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('title').value.trim();
      const content = document.getElementById('content').value.trim();
      if (title && content) {
        manager.add(new Note(title, content));
        form.reset();
        updateUI();
      }
    });

    notesDiv.addEventListener('click', e => {
      if (e.target.classList.contains('delete-btn')) {
        const title = e.target.dataset.title;
        manager.delete(title);
        updateUI();
      }
    });

    updateUI();