function calculateBudget() {

    let travel =
        Number(document.getElementById("travel").value);

    let hotel =
        Number(document.getElementById("hotel").value);

    let food =
        Number(document.getElementById("food").value);

    let total = travel + hotel + food;

    document.getElementById("total").innerHTML =
        "Total Budget: ₹" + total;
}

function addItem() {

    let item =
        document.getElementById("itemInput").value;

    if (item === "") {
        alert("Enter an item");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "item-checkbox";

    let span = document.createElement("span");
    span.textContent = item;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    checkbox.addEventListener("change", function() {
        if (this.checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }
        saveItems();
    });

    deleteBtn.addEventListener("click", function() {
        li.remove();
        saveItems();
    });

    document.getElementById("list").appendChild(li);

    saveItems();

    document.getElementById("itemInput").value = "";
}

function saveItems() {

    let items = [];

    let list =
        document.querySelectorAll("#list li");

    list.forEach(function(li) {
        items.push(li.textContent);
    });

    localStorage.setItem(
        "travelItems",
        JSON.stringify(items)
    );
}

function loadItems() {

    let items =
        JSON.parse(localStorage.getItem("travelItems"));

    if (items) {

        items.forEach(function(item) {

            let li =
                document.createElement("li");

            let checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "item-checkbox";

            let span = document.createElement("span");
            span.textContent = item;

            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteBtn);

            checkbox.addEventListener("change", function() {
                if (this.checked) {
                    li.classList.add("completed");
                } else {
                    li.classList.remove("completed");
                }
                saveItems();
            });

            deleteBtn.addEventListener("click", function() {
                li.remove();
                saveItems();
            });

            document.getElementById("list")
                .appendChild(li);

        });

    }
}

function sendMessage() {

    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;

    if (name === "" || email === "") {

        alert("Please fill all fields");

    } else {

        alert("Message Sent Successfully");

    }

}

window.onload = loadItems;