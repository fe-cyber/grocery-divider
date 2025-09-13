let formCount = 1;
let forms = document.getElementsByClassName('itemPrice');
let form=forms[forms.length-1];
form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
      e.preventDefault(); // 
      addRow(form);
    }
  });

function addRow(targetForm) {
  console.log("Here at add row")
  const addedRow = document.createElement("div");
  addedRow.classList.add("item-row");
  let itemClass = "itemInd-" + formCount;
  let priceClass = "priceInd-" + formCount;
  addedRow.innerHTML = 
  `<input type="text" name="itemInd" class="${itemClass}" placeholder="Item" required> <input type="number" step="any" name="priceInd" class="${priceClass}" placeholder="Price" required> <br>`;
  targetForm.appendChild(addedRow);
}

function cloneForm() {
  const template = document.getElementById("formTemplate");
  const clone = template.content.cloneNode(true);
  formCount++
  clone.id= `form-${formCount}`;
  clone.querySelectorAll("[id]").forEach(el => {
    console.log(el.id + "this is the ids");
    const oldId = el.id;
    el.id = oldId.replace(/\d+$/, "") + formCount; 
    console.log(el.id + "this is new id");
  });

  clone.querySelectorAll(".itemInd-1").forEach(el => {
    oldClass = el.className;
    el.className = oldClass.replace(/\d+$/, "") + formCount; 
    console.log(el.className + "this is the update cals name")
  });

  clone.querySelectorAll(".priceInd-1").forEach(el => {
    oldClass = el.className;
    el.className = oldClass.replace(/\d+$/, "") + formCount; 
    console.log(el.className + "this is the update cals name")
  });
  

  clone.querySelectorAll("input").forEach(Input => Input.value = "");
  formContainer.appendChild(clone);
  let forms = document.getElementsByClassName('itemPrice');
  console.log(forms.length + " should be 2")
  let form=forms[forms.length-1];
  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
      e.preventDefault();
      addRow(form);
    }
  });
};

let totals=[]
let nameInd=[]
function calculateTotalInd(e) {
  e.preventDefault();
  console.log("Here at ind total")
  let total=0;
  console.log(formCount)
  let ele = document.getElementsByClassName("priceInd-"+formCount);
  console.log("ele " + ele.length);
  for (let i=0; i<ele.length; i++) {
    total += parseFloat(ele[i].value);
    console.log(total);
  }
  total = Math.round(total * 100) / 100;
  totals.push(total);
  console.log(totals);

  let name=document.getElementById("name-"+formCount).value;
  nameInd.push(name);
  console.log(nameInd);
}

const secondForm = document.getElementById('nameItemPrice');

let items = [];

secondForm.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
      e.preventDefault(); // 
      addItems(e.target.closest(".item-row"));
      secondAddRow();
    }
  });

function secondAddRow() {
  console.log("here");
  const addedRow = document.createElement("div");
  addedRow.classList.add("item-row");
  addedRow.innerHTML = 
  '<input type="text" class="names" name="names" placeholder="Names"> <input type="text" class="item" name="item" placeholder="Item" required> <input type="number" step="any" class="price" name="price" placeholder="Price" required> <br> <submit type="submit"></submit>';
  secondForm.appendChild(addedRow);
}

function addItems(row) {
  console.log("here at add items")
  const names = row.querySelector(".names").value.split(", ");
  const item = row.querySelector(".item").value;
  const number = names.length;
  let price = (parseFloat(row.querySelector(".price").value)) / number;
  price = Math.round(price * 100) / 100;
  items.push({names, item, price, number});
  console.log(items);
}

function openSummary() {
  document.getElementById("overlay").classList.add("show");
  addSummary();
}

function closeSummary() {
  document.getElementById("overlay").classList.remove("show");
}

document.getElementById("overlay").addEventListener("click", function(e) {
  if (e.target === this) { 
    closeSummary();
  }
});


const final = [];
function calcSummary() {
  console.log("here at adding");
  console.log(nameInd);
  for (let j=0; j<nameInd.length; j++) {
    console.log(nameInd.length + " nameInd.length");
    let sum = 0;
    for (let i=0; i<items.length; i++) {
      if (items[i].names.includes(nameInd[j])) {
        sum = sum + items[i].price;
      }
    }
    sum += totals[j];
    console.log(sum);
    let name =nameInd[j];
    final.push({name, sum});
  }
  console.log(final);
  return final;
}

function addSummary() {
  console.log("Here at add row")
  let final = calcSummary();
  const addedLine = document.createElement("div");
  addedLine.classList.add("summary");
  for (let i=0; i<final.length; i++) {
    console.log(final[i].name + "name");
    console.log(final[i].sum + "sum");
    const h3= document.createElement("h3");
    h3.classList.add("nameSum");
    h3.textContent = `${final[i].name}: £ ${final[i].sum.toFixed(2)}`; 
    addedLine.appendChild(h3);
  }

  const container = document.getElementById("summary")
  container.appendChild(addedLine)
}