const listSection = document.querySelector("#listSection");

let storage = JSON.parse(localStorage.getItem('data')) || [];


storage.forEach(element => {
    const item = `<div class="content">
                    <div id="item" contenteditable="true">${element}</div>
                    <button id="edit" onclick="update(event)">edit</button>
                    <button id="check" style="display:none;">check</button>
                    <button id="del" onclick="del(event)">delete</button>
                </div>`;
                
    listSection.innerHTML += item;
});


function save() {
    let listTask = document.getElementById("listTask");
    if (listTask.textContent) {
        storage.push(listTask.textContent);
        const item = `<div class="content">
                <div id="item" contenteditable="true">${listTask.textContent}</div>
                <button id="edit" onclick="update(event)">edit</button>
                <button id="check" style="display:none;">check</button>
                <button id="del" onclick="del(event)">delete</button>
            </div>`;

        listSection.innerHTML += item;
        listTask.textContent = "";
    }
    else {
        listTask.focus();
    }

    saveStorage();
    console.log(storage);
}

function clearStorage() {
    localStorage.clear();
    listSection.innerHTML = "";
}

function update(event) {
    const parent = event.currentTarget.parentElement.closest(".content");
    const index = [...parent.parentElement.children].indexOf(parent);
    const item = parent.querySelector("#item");
    const edit = parent.querySelector("#edit");
    const check = parent.querySelector("#check");

    item.contentEditable = true;
    item.focus();
    const selection = window.getSelection();
    selection.selectAllChildren(item);
    selection.collapseToEnd();
    edit.style.display = "none";
    check.style.display = "block";

    check.onclick = () => {
        item.contentEditable = false;
        edit.style.display = "block";
        check.style.display = "none";


        storage[index] = item.textContent;
        saveStorage();
    };
}

function del(event) {
    const parent = event.currentTarget.parentElement.closest(".content");
    const index = [...parent.parentElement.children].indexOf(parent);
    parent.remove();
    storage.splice(index, 1);
    saveStorage();
}

function saveStorage() {
    localStorage.setItem('data', JSON.stringify(storage));
}


