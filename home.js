let formCount = 1;
let forms = document.getElementsByClassName('itemPrice');
let form=forms[forms.length-1];

// detects when inputs have been enterred in individual items form
form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
      e.preventDefault(); // 
      addRow(form);
    }
  });

// Adds more inputs for user to enter items and price dynammically
function addRow(targetForm) {
  const addedRow = document.createElement("div");
  addedRow.classList.add("item-row");
  let itemClass = "itemInd-" + formCount;
  let priceClass = "priceInd-" + formCount;
  addedRow.innerHTML = 
  `<input type="text" name="itemInd" class="${itemClass}" placeholder="Item" required> <input type="number" step="any" name="priceInd" class="${priceClass}" placeholder="Price" required> <br>`;
  targetForm.appendChild(addedRow);
}

//clones the individual items form so more names can be added
function cloneForm() {
  const template = document.getElementById("formTemplate");
  const clone = template.content.cloneNode(true);
  //increments count
  formCount++
  clone.id= `form-${formCount}`;

  //updates the new form id to include the form number
  clone.querySelectorAll("[id]").forEach(el => {
    const oldId = el.id;
    el.id = oldId.replace(/\d+$/, "") + formCount; 
  });

  //updates the new form item input class name to include the form number
  clone.querySelectorAll(".itemInd-1").forEach(el => {
    oldClass = el.className;
    el.className = oldClass.replace(/\d+$/, "") + formCount; 
  });

  //updates the new form price input class name to include the form number
  clone.querySelectorAll(".priceInd-1").forEach(el => {
    oldClass = el.className;
    el.className = oldClass.replace(/\d+$/, "") + formCount; 
  });
  
  //Ensures that only the form being used is updated
  clone.querySelectorAll("input").forEach(Input => Input.value = "");
  formContainer.appendChild(clone);
  let forms = document.getElementsByClassName('itemPrice');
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
//Calculates the total price for the items of an individual
function calculateTotalInd(e) {
  e.preventDefault();
  let total=0;
  let ele = document.getElementsByClassName("priceInd-"+formCount);
  //iterates through the prices and sums them
  for (let i=0; i<ele.length; i++) {
    total += parseFloat(ele[i].value);
  }

  //rounds the total to 2 d.p and stores
  total = Math.round(total * 100) / 100;
  totals.push(total);

  //stores the name associated with the total
  let name=document.getElementById("name-"+formCount).value;
  nameInd.push(name);
}

const secondForm = document.getElementById('nameItemPrice');

let items = [];

//Detects when the shared items form is used
secondForm.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
      e.preventDefault(); // 
      addItems(e.target.closest(".item-row"));
      secondAddRow();
    }
  });

//Adds more name, price and item inputs to the form
function secondAddRow() {
  const addedRow = document.createElement("div");
  addedRow.classList.add("item-row");
  addedRow.innerHTML = 
  '<input type="text" class="names" name="names" placeholder="Names"> <input type="text" class="item" name="item" placeholder="Item" required> <input type="number" step="any" class="price" name="price" placeholder="Price" required> <br> <submit type="submit"></submit>';
  secondForm.appendChild(addedRow);
}

let openedOnce = false;
//Calculates the price per person for each item
function addItems(row) {
  const names = row.querySelector(".names").value.split(", ");
  const item = row.querySelector(".item").value;
  const number = names.length;
  let price = (parseFloat(row.querySelector(".price").value)) / number;
  price = Math.round(price * 100) / 100;
  items.push({names, item, price, number});
}

//Detects when the summary button is pressed
function openSummary() {
  document.getElementById("overlay").classList.add("show");
  addSummary();
}

//Detects when the user clicks off the summary button
function closeSummary() {
  openedOnce = true;
  document.getElementById("overlay").classList.remove("show");
}

document.getElementById("overlay").addEventListener("click", function(e) {
  if (e.target === this) { 
    closeSummary();
  }
});


const final = [];
//Calculate the totals for each person by summing their individual and shared totals
function calcSummary() {
  //ensures summary is only calculated once
  if (openedOnce == false) {
    //checks if the name is in the shared item to add to the total
    for (let j=0; j<nameInd.length; j++) {
      let sum = 0;
      for (let i=0; i<items.length; i++) {
        if (items[i].names.includes(nameInd[j])) {
          sum = sum + items[i].price;
        }
      }
      sum += totals[j];
      let name =nameInd[j];
      final.push({name, sum});
    }
    return final;
  } else {
    return;
  }
}

//Edits html to include summary
function addSummary() {
  let final = calcSummary();
  const addedLine = document.createElement("div");
  addedLine.classList.add("summary");
  for (let i=0; i<final.length; i++) {
    const h3= document.createElement("h3");
    h3.classList.add("nameSum");
    h3.textContent = `${final[i].name}: £ ${final[i].sum.toFixed(2)}`; 
    addedLine.appendChild(h3);
  }

  const container = document.getElementById("summary")
  container.appendChild(addedLine)
}