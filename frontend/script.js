let list = [];
document.getElementById("add").onclick = function () {
  let name = document.getElementById("item").value;
  let quantity = Number(document.getElementById("quantity").value);
  addToLIst(name, quantity);
  display();
};

function addToLIst(name, quantity) {
  if (!name) {
    return;
  }
  let existing = list.find((item) => item.name === name);
  if (existing) {
    existing.quantity = existing.quantity + Number(quantity);
  } else {
    list.push({ name: name, quantity: quantity, isBought: false });
  }
}

function display() {
  let temp = "";
  for (let i = 0; i < list.length; i++) {
    if (list[i].isBought) {
      temp +=
        "<li class='done'> name: " +
        list[i].name +
        " quantity: " +
        list[i].quantity +
        "<button class='bought' onclick='bought(event)' data-name='" +
        list[i].name +
        "'>סמן כנקנה</button><button class='remove' onclick='remove(event)' data-name='" +
        list[i].name +
        "'>הסר</button></li>";
    } else {
      temp +=
        "<li> name: " +
        list[i].name +
        " quantity: " +
        list[i].quantity +
        "<button class='bought' onclick='bought(event)' data-name='" +
        list[i].name +
        "'>סמן כנקנה</button><button class='remove' onclick='remove(event)' data-name='" +
        list[i].name +
        "'>הסר</button></li>";
    }
  }

  document.getElementById("list").innerHTML = temp;
}

function remove(event) {
  let name = event.target.dataset.name;
  list = list.filter((item) => item.name !== name);
  display();
}

function bought(event) {
  let name = event.target.dataset.name;
  let item = list.find((item) => item.name === name);
  item.isBought = !item.isBought;
  display();
}
