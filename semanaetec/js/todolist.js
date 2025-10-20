document.getElementById("form-add-todo").addEventListener("submit", function(event) {
    event.preventDefault(); // evita recarregamento da página
});

function createTaskElement(task) {
    let listItem = document.createElement('li');
    listItem.className = 'bg-gray-700 p-3 rounded-lg flex items-center justify-between group cursor-move';
    listItem.draggable = true;
    listItem.setAttribute('data-task', task);
    listItem.innerHTML = `
        <div class="flex items-center gap-3">
            <input type="checkbox" class="w-5 h-5 rounded" onclick='concluirTarefa(this)'>
            <span class="text-white">${task}</span>
        </div>
    `;
    

    listItem.addEventListener('dragstart', handleDragStart);
    listItem.addEventListener('dragend', handleDragEnd);
    
    return listItem;
}

function tarefaComum() {
    let task = document.querySelector('input[name="task"]').value.trim();
    if (task) {
        let listItem = createTaskElement(task);
        document.getElementById('todo-section1').appendChild(listItem);
        document.querySelector('input[name="task"]').value = '';
        showSuccessAlert();
    } else {
        showWarningAlert();
    }
}

function tarefaImportante() {
    let task = document.querySelector('input[name="task"]').value.trim();

    if (task) {
        let listItem = createTaskElement(task);
        document.getElementById('todo-section2').appendChild(listItem);
        document.querySelector('input[name="task"]').value = '';
        showSuccessAlert();
    } else {
        showWarningAlert();
    }
}

function tarefaUrgente() {
    let task = document.querySelector('input[name="task"]').value.trim();

    if (task) {
        let listItem = createTaskElement(task);
        document.getElementById('todo-section3').appendChild(listItem);
        document.querySelector('input[name="task"]').value = '';
        showSuccessAlert();
    } else {
        showWarningAlert();
    }
}

let draggedItem = null;

function handleDragStart(e) {
    draggedItem = this;
    this.classList.add('opacity-50');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', this.getAttribute('data-task'));
}

function handleDragEnd(e) {
    this.classList.remove('opacity-50');
    draggedItem = null;
}

function allowDrop(e) {
    e.preventDefault();
}

function drop(e, targetId) {
    e.preventDefault();
    if (draggedItem) {
        const targetList = document.getElementById(targetId);
        targetList.appendChild(draggedItem);
        
        // Add animation effect
        draggedItem.classList.add('scale-105', 'transition-transform');
        setTimeout(() => {
            draggedItem.classList.remove('scale-105');
        }, 300);
        
        // Show success message
        Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: 'Tarefa movida com sucesso!',
            showConfirmButton: false,
            timer: 1500
        });
    }
}

// Helper functions for alerts
function showSuccessAlert() {
    Swal.fire({
        title: "Boa!",
        text: "Adicionado!",
        imageUrl: "../IMAGENS/ricardo milos.png",
        imageWidth: 400,
        imageHeight: 200,
    });
}

function showWarningAlert() {
    Swal.fire({
        title: "Ei!",
        text: "Adicione uma tarefa antes de apertar o botão!",
        icon: "warning"
    });
}

// Update concluirTarefa function
function concluirTarefa(checkbox) {
    const listItem = checkbox.closest('li');
    const taskText = listItem.querySelector('span');
    
    if (checkbox.checked) {
        taskText.classList.add('line-through', 'text-gray-500');
        listItem.classList.add('completed', 'opacity-75');
    } else {
        taskText.classList.remove('line-through', 'text-gray-500');
        listItem.classList.remove('completed', 'opacity-75');
    }
}

function deletarTarefasConcluidas() {
    const tarefasConcluidas = document.querySelectorAll('li.completed');
    if (tarefasConcluidas.length === 0) {
        Swal.fire({
            title: "Nada para deletar!",
            text: "Nenhuma tarefa concluída foi encontrada.",
            icon: "info"
        });
        return;
    }
    tarefasConcluidas.forEach(tarefa => tarefa.remove());
    Swal.fire({
        title: "Feito!",
        text: "Tarefas concluídas foram concluídas.",
        icon: "success"
    });
}
