function renderReports(){
  document.getElementById("mainContent").innerHTML=`<div class="page-heading"><div><h1>Reports & Analytics</h1><p>District, crop, farmer and transaction reporting</p></div><div class="d-flex gap-2"><button class="btn btn-outline-primary" onclick="exportReportCSV()"><i class="fa-solid fa-file-csv me-2"></i>CSV</button><button class="btn btn-primary" onclick="exportReportPDF()"><i class="fa-solid fa-file-pdf me-2"></i>PDF</button></div></div>
  <div class="filter-bar"><input type="date" class="form-control" value="2026-01-01"><input type="date" class="form-control" value="2026-12-29"><select class="form-select"><option>All districts</option><option>Mumbai</option><option>Pune</option><option>Nashik</option></select><select class="form-select"><option>All crops</option>${App.crops.map(c=>`<option>${c.name}</option>`).join("")}</select></div>
  <div class="metrics-grid">${metric("fa-chart-line","32.4 q/ha","Average yield","+12.5%")}${metric("fa-coins","₹3,640","Input cost / acre","-3.1%")}${metric("fa-percent","8.7%","Mandi price volatility","Coefficient")}${metric("fa-money-bill-transfer","₹407,200","Transaction volume","+18.4%")}</div>
  <div class="dashboard-grid"><div><div class="chart-card"><div class="card-heading"><h2>District-Wise Production</h2><span class="chart-subtitle">Quintals</span></div><div class="chart-wrap"><canvas id="districtReportChart"></canvas></div></div><div class="chart-card"><div class="card-heading"><h2>Seasonal Production</h2><span class="chart-subtitle">Crop quantity</span></div><div class="mini-chart-wrap"><canvas id="seasonReportChart"></canvas></div></div><div class="table-card"><div class="table-card-header"><h2>Crop-Wise Report</h2></div>${App.table(["Crop","District","Production","Yield","Volatility"],App.crops.map((c,i)=>[c.name,c.district,`${c.production} ${c.unit}`,c.yield,`${(5+i*1.7).toFixed(1)}%`]))}</div></div><div><div class="chart-card"><div class="card-heading"><h2>Report Mix</h2></div><div class="chart-wrap"><canvas id="reportPieChart"></canvas></div></div><div class="chart-card"><div class="card-heading"><h2>Monthly Transactions</h2></div><div class="chart-wrap"><canvas id="reportLineChart"></canvas></div></div><div class="chart-card"><div class="card-heading"><h2>Rainfall Trend</h2><span class="chart-subtitle">mm</span></div><div class="mini-chart-wrap"><canvas id="reportRainfallChart"></canvas></div></div></div></div>`;
  renderChart("districtReportChart","bar",["Mumbai","Pune","Nashik","Aurangabad","Kolhapur"],[4200,3150,1890,2740,2380],"rgba(34,197,94,.75)");
  const ctx1=document.getElementById("reportPieChart"),pie=new Chart(ctx1,{type:"doughnut",data:{labels:["Cereal","Vegetable","Fiber","Pulse"],datasets:[{data:[42,28,18,12],backgroundColor:["#14532d","#22c55e","#86efac","#f59e0b"]}]},options:{responsive:true,maintainAspectRatio:false}});
  App.charts.push(pie);
  renderChart("reportLineChart","line",["Jul","Aug","Sep","Oct","Nov","Dec"],[220,310,290,410,380,520],"rgba(21,128,61,1)");
  const seasonCtx=document.getElementById("seasonReportChart");
  if(seasonCtx){
    const seasonLabels=[...new Set(App.crops.map(c=>c.season))];
    const seasonData=seasonLabels.map(season=>App.crops.filter(c=>c.season===season).reduce((sum,c)=>sum+Number(c.production||0),0));
    const chart=new Chart(seasonCtx,{type:"polarArea",data:{labels:seasonLabels,datasets:[{data:seasonData,backgroundColor:["rgba(20,83,45,.78)","rgba(34,197,94,.72)","rgba(224,182,74,.72)","rgba(96,165,250,.72)"]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom",labels:{boxWidth:10,font:{size:10}}}}}});
    App.charts.push(chart);
  }
  renderChart("reportRainfallChart","bar",App.rainfall.map(r=>r.month),App.rainfall.map(r=>r.mm),"rgba(54,162,235,.75)");
}
function exportReportCSV(){
  const csv=["ID,Farmer,Crop,Type,Amount,Status",...App.transactions.map(t=>`${t.id},"${t.farmer}",${t.crop},${t.type},${t.total},${t.status}`)].join("\n");
  downloadText(csv,"agri-transactions-report.csv","text/csv");App.toast("CSV report downloaded");
}
function exportReportPDF(){
  if(!window.jspdf){App.toast("PDF library unavailable","error");return}
  const {jsPDF}=window.jspdf,doc=new jsPDF();doc.setFontSize(18);doc.text("Agri Operations Transaction Report",14,20);doc.setFontSize(10);App.transactions.forEach((t,i)=>doc.text(`${i+1}. ${t.id} | ${t.farmer} | ${t.crop} | INR ${t.total} | ${t.status}`,14,32+i*10));doc.save("agri-transaction-report.pdf");App.toast("PDF report downloaded");
}
function downloadText(text,name,type){const blob=new Blob([text],{type}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href)}
