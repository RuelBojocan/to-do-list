const listSection = document.querySelector("#listSection");
const now = new Date();

let storage = JSON.parse(localStorage.getItem('data')) || [];


storage.forEach(element => {
    generator(element);
});

function generator(element){
    const item = `<div class="content">
                    <div id="item">${element.task}</div>
                    <div id="dateTime">
                        <p>${element.date}</p>
                        <p>${element.time}</p>
                    </div>
                    <button id="edit" onclick="update(event)">edit</button>
                    <button id="check" style="display:none;">check</button>
                    <button id="del" onclick="del(event)">delete</button>
                </div>`;

    listSection.innerHTML += item;
}

function save() {
    let listTask = document.getElementById("listTask");

    if (listTask.innerText) {
        const saveVal = {
            task: listTask.innerText,
            date: now.toLocaleDateString("en-GB"),
            time: now.toLocaleTimeString("en-GB")
        };

        storage.push(saveVal);
        
        generator(saveVal);
        listTask.innerText = "";
    }
    else {
        listTask.focus();
    }

    saveStorage();
    console.log(storage);
}

function clearStorage() {
    storage = [];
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


        storage[index] = {
            task: item.innerText,
            date: now.toLocaleDateString("en-GB"),
            time: now.toLocaleTimeString("en-GB")
        };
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


