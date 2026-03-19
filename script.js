let shoppingList = [];

let input = document.getElementById("itemInput");
let addBtn = document.getElementById("addBtn");
let removeBtn = document.getElementById("removeBtn");
let list = document.getElementById("list");

function addItem(item) {
  if (!shoppingList.includes(item)) {
    shoppingList.push(item);
  }
}

function removeLastItem() {
  shoppingList.pop();
}

function displayList() {
  list.innerHTML = "";

  for (let i = 0; i < shoppingList.length; i++) {
    let li = document.createElement("li");
    li.innerText = shoppingList[i];
    list.appendChild(li);
  }
}

function displayListConsole() {
  console.log(shoppingList);
}

function filterItems(searchTerm) {
  return shoppingList.filter(function (item) {
    return item.toLowerCase().includes(searchTerm.toLowerCase());
  });
}

addBtn.addEventListener("click", function () {
  shoppingList.push(input.value);
  input.value = "";
  displayList();
});

removeBtn.addEventListener("click", function () {
  shoppingList.pop();
  displayList();
});


addItem('Bowl')
addItem('Spoon')
addItem ('cereal')
addItem('milk')

// console.log(filterItems('milk'))
// removeLastItem()
// displayListConsole()