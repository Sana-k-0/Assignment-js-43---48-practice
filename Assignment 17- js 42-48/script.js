//Ques 3

function del(rowId) {
        
        var row = document.getElementById(rowId);
        
        
        var index = row.rowIndex;
        
        
        document.getElementById("studentTable").deleteRow(index);
    }

//Ques 5

let count = 0;

    function changeCounter() {
      document.getElementById("counter").innerText = count;
    }

    function increase() {
      count++;
      changeCounter();
    }

    function decrease() {
      count--;
      changeCounter();
    }