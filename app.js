let seats = [
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""]
];

let mode = "assign";
let selectedRow = -1;
let selectedCol = -1;

// build grid
function drawChart() {
  let grid = document.getElementById("grid");
  let html = "<table>";

  for (let i = 0; i < seats.length; i++) {
    html += "<tr>";

    for (let j = 0; j < seats[i].length; j++) {
    
    //text that shows input name or empty
      let text = seats[i][j] === "" ? "Empty" : seats[i][j];

     //classes
      let className = seats[i][j] === "" ? "empty" : "filled";
      if (i === selectedRow && j === selectedCol) {
        className += " selected";
      }

      // td using template literal like you asked
      html += `<td id="${i}-${j}" class="${className}" onclick="cellClicked(this, ${i}, ${j})">${text}</td>`;
    }

    html += "</tr>";
  }

  html += "</table>";
  grid.innerHTML = html;

  updateStats();
}

// click behavior (assign/remove)
function cellClicked(cell, row, col) {
  selectedRow = row;
  selectedCol = col;

  let msg = document.getElementById("message");
  let input = document.getElementById("studentName");

  if (mode === "assign") {
    let name = input.value.trim();

    if (name === "") {
      msg.innerHTML = "Type a name first.";
    } else if (seats[row][col] !== "") {
      msg.innerHTML = "Seat already taken.";
    } else {
      seats[row][col] = name;
      input.value = "";
      msg.innerHTML = `Assigned ${name} to row ${row + 1}, seat ${col + 1}.`;
    }
  } else {
//if seat is empty, show message if not remove student and show message with name and seat info
    if (seats[row][col] === "") {
      msg.innerHTML = "That seat is already empty.";
    } else {
      let removed = seats[row][col];
      seats[row][col] = "";
      msg.innerHTML = `Removed ${removed} from row ${row + 1}, seat ${col + 1}.`;
    }
  }

  drawChart();
}

// mode functions

//assignn mode
function assignMode() {
  mode = "assign";
  document.getElementById("modeText").innerHTML = "Mode: Assign (click empty seat)";
  document.getElementById("message").innerHTML = "";
  drawChart();
}
//remove mode
function removeMode() {
  mode = "remove";
  document.getElementById("modeText").innerHTML = "Mode: Remove (click filled seat)";
  document.getElementById("message").innerHTML = "";
  drawChart();
}

// resetChart() function
function resetChart() {
  for (let i = 0; i < seats.length; i++) {
    for (let j = 0; j < seats[i].length; j++) {
      seats[i][j] = "";
    }
  }

  selectedRow = -1;
  selectedCol = -1;

  document.getElementById("message").innerHTML = "Seating chart reset.";
  drawChart();
}

//update stat
function updateStats() {
  let filled = 0;
  let total = 0;

  for (let i = 0; i < seats.length; i++) {
    for (let j = 0; j < seats[i].length; j++) {
      total++;
      if (seats[i][j] !== "") filled++;
    }
  }

  document.getElementById("stats").innerHTML = `Assigned Seats: ${filled} / ${total}`;
}

// start onload
assignMode();