var bookName = document.getElementById("bookName");
var siteAdd = document.getElementById("siteAdd");
var tableBody = document.getElementById("tableBody");
var submitButton = document.getElementById("submitButton");
var updateButton = document.getElementById("updateButton");
var searchSite = document.getElementById("searchSite");

var siteList;
var globalIndex;

if (localStorage.getItem("siteList")) {
  siteList = JSON.parse(localStorage.getItem("siteList"));
  displaySite(siteList)
} else {
  siteList = [];
}

function addSite() {
    if (siteNameValidation() && siteAddValidation()) { 
        var site = {
        name: bookName.value,
        address: siteAdd.value,
      };
      siteList.push(site);
      displaySite(siteList);
      clearInputs()
      saveToLocalStorage();

        
    }else{  alert('Please enter a valid Book Name and URL');
        }
 
}

function displaySite(sList, term=0) {
  if (sList.length > 0) {
    var cartoona = "";
    for (let i = 0; i < sList.length; i++) {
      cartoona += `
       <tr> <td>${i}</td>
          <td>${term?sList[i].name.toLowerCase().replace(term,`<span class="bg-warning fw-bolder">${term}</span>` ) : sList[i].name}</td>
          <td><div class="btn btn-success" onclick="visitSite(${i})">Visit</div></td>
          <td><div  class="btn btn-warning" onclick="deleteSite(${i})">Delete</div></td>      
          <td><div  class="btn btn-danger" onclick="setFormToUpdate(${i})">Update</div></td>       </tr>
  `;
    }
    tableBody.innerHTML = cartoona;
  }else{
    tableBody.innerHTML= `<div class=" mx-auto alert alert-warning text-center py-5 my-5 ">No Match Found</div>
`
    }

}

function clearInputs() {
  bookName.value = null;
  siteAdd.value = null;
}

function deleteSite(index) {
  siteList.splice(index, 1);
  displaySite(siteList);
 
  saveToLocalStorage()
}

function saveToLocalStorage() {
  localStorage.setItem("siteList", JSON.stringify(siteList));
}

function visitSite(index) {

window.open( siteList[index].address , "_blank")
   

}





function siteNameValidation() {
    var regex = /^[a-z][a-z]{3,}$/;
    if (regex.test(bookName.value)) {

        bookName.classList.add("is-valid");
        bookName.classList.remove("is-invalid");

        return true
        
    }else{
        bookName.classList.add("is-invalid");
        bookName.classList.remove("is-valid");

        return false
    }

}

function siteAddValidation() {
    var regex = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,6}(\/[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]*)?$/i

    if (regex.test(siteAdd.value)) {

        siteAdd.classList.add("is-valid");
        siteAdd.classList.remove("is-invalid");
 
        return true
        
    }else{
      siteAdd.classList.add("is-invalid");
      siteAdd.classList.remove("is-valid");

        return false
    }
}

function setFormToUpdate(index) {
  globalIndex = index
  bookName.value =  siteList[index].name;
  siteAdd.value =  siteList[index].address;
  submitButton.classList.add("d-none");
  updateButton.classList.remove("d-none");

}


function updateSite() {
  if (siteNameValidation() && siteAddValidation()){
    siteList[globalIndex].name =  bookName.value;
    siteList[globalIndex].address =  siteAdd.value;
    submitButton.classList.remove("d-none");
    updateButton.classList.add("d-none");
    displaySite(siteList);
    saveToLocalStorage();
    clearInputs();
  }
  else{alert('Please enter a valid Book Name and URL');

  }

}

function searchForSite(){
  var term = searchSite.value;
  var searchList = []
  for (let i = 0; i < siteList.length; i++) {
       if(siteList[i].name.toLowerCase().includes(term.toLowerCase()))
        {
          searchList.push(siteList[i])
        } else {

        }
        displaySite(searchList, term)

  }
}