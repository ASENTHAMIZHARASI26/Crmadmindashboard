// Home pages
function click_page(page){
    let aside_=document.getElementById("aside_");
    if(page==="Dashboad")aside_.innerHTML="Dashboad";
    if (page==="Customers")aside_.innerHTML="Customers";
    if(page==="Lead")aside_.innerHTML="Lead";
    if (page==="Reports")aside_.innerHTML="Reports";
    if(page==="Payments")aside_.innerHTML="Payments";
}
// Customer Growth
const ctx = document.getElementById("myChart").getContext("2d");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May"],
        datasets: [{
          label: "New Customers",
          data: [20, 35, 40, 55,70,95],
          backgroundColor: "#00b4d8"
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
   
    })

// mychart_line
const ctxy = document.getElementById("mychart_line").getContext("2d");

new Chart(ctxy, {
  type: "line",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [{
      label: "Weekly Customers",
      data: [0, 25, 50, 75, 95],
      borderColor: "#00b4d8",
      backgroundColor: "rgba(0,180,216,0.2)",    fill: true,
      tension: 0.4
    }]
  },
options: {
        responsive: true,
        scales: {
          y: { beginAtZero: true}
        }
      }
});
// count 

const counter=document.querySelectorAll(".count")
const duration=2000; //total duration in ms

counter.forEach(counter =>{
    const target=+counter.getAttribute("data-target")
    const increment= target/(duration/20);

    let count=0;
    const update=()=>{
         count += increment;
         if (count < target) {
          counter.innerText = Math.floor(count);
          setTimeout(update, 20);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };
      update();
    });
   
        

  
  
  
