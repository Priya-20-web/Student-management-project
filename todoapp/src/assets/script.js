function addStudent() {

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    if(name === "" || course === ""){
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);

    cell1.innerHTML = name;
    cell2.innerHTML = course;

    cell3.innerHTML =
        `<button class="delete-btn" onclick="deleteStudent(this)">
            Delete
        </button>`;

    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
}

function deleteStudent(btn){
    btn.parentElement.parentElement.remove();
}

function searchStudent(){

    let input = document.getElementById("search").value.toLowerCase();

    let rows = document.querySelectorAll("#studentList tr");

    rows.forEach(row => {

        let name = row.cells[0].innerText.toLowerCase();

        if(name.includes(input)){
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}