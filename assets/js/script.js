
   const btn = document.getElementById('calculateProfitOrLoss');
   btn.addEventListener('click', function() {
         event.preventDefault();

      const cost = parseFloat(document.getElementById("costPrice").value);
      const selling = parseFloat(document.getElementById("sellingPrice").value);
      const summaryTable = document.getElementById("summaryTable");

      const difference = selling - cost;
      let message = "";
      let status = "";
      let color = "";

      if (difference > 0) {
         message = `Profit: "$"${difference.toFixed(2)}`;
        color = "text-success";
        status = "Profit";
       
      } else if (difference < 0) {
        message = `Loss: "$"${Math.abs(difference).toFixed(2)}`;
        color = "text-danger";
        status = "Loss";
      } else {
        message = `No Profit, No Loss`;
        color = "text-info";
        status = "No sales made";
      }

     

      summaryTable.innerHTML = `
        <tr>
          <td>$${cost.toFixed(2)}</td>
          <td>$${selling.toFixed(2)}</td>
          <td class="${color}">$${Math.abs(difference).toFixed(2)}</td>
          <td class="${color} fw-semibold">${status}</td>
        </tr>
      `;
    }
  )
