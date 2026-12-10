let list = [];
document.getElementById("add").onclick = function(){
    let name = document.getElementById("item").value;
    let quantity = document.getElementById("quantity").value;
    addToLIst(name, quantity);
    display();
}

function addToLIst(name, quantity){
    let existing  = list.find(item => item.name === name)
    if(existing){
        existing.quantity = Number(existing.quantity) + Number(quantity);
    }else{
        list.push({name: name, quantity: quantity });

    }
}

function display(){
    let temp = "";
    for (let i=0;i < list.length;i++){
        temp += "<li> name: "+list[i].name+" quantity: "+list[i].quantity+"<button id='bought' data-name='"+list[i].name+"'>סמן כנקנה</button><button id='remove' data-name='"+list[i].name+"'>הסר</button></li>";
    }

    document.getElementById("list").innerHTML = temp;
}
