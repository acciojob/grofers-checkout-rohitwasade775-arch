const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
    let prices = document.querySelectorAll(".prices");

    // Calculate total
    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total = total + Number(prices[i].innerText);
    }

    // Create new row
    let row = document.createElement("tr");

    // Create new cell
    let cell = document.createElement("td");

    // Display total
    cell.innerText = total;

    // Add cell to row
    row.appendChild(cell);

    // Add row to table
    document.querySelector("table").appendChild(row);
  
};

getSumBtn.addEventListener("click", getSum);

