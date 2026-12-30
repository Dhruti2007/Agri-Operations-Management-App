function renderDashboard(){
  const pending=App.transactions.filter(t=>t.status==="Pending").length;
  const totalLand=App.farmers.reduce((sum,f)=>sum+(parseFloat(f.land)||0),0);
  const totalProduction=App.crops.reduce((sum,c)=>sum+Number(c.production||0),0);
  document.getElementById("mainContent").innerHTML=`
    <div class="page-heading"><div><span class="eyebrow">OPERATIONS CENTER</span><h1>Good morning</h1><p>Here’s what’s happening across your agricultural network today.</p></div><button class="btn btn-primary" onclick="Navigation.open('transactions')"><i class="fa-solid fa-plus me-2"></i>New Transaction</button></div>
    <section class="dashboard-hero">
      <div class="hero-copy">
        <span class="hero-tag"><i class="fa-solid fa-location-dot me-2"></i>Mumbai Region</span>
        <h2>Harvest better.<br><span>Operate smarter.</span></h2>
        <p>Production is up 8.4% this month. 2 transactions need your attention.</p>
      </div>
      <div class="hero-weather">
        <i class="fa-solid fa-cloud-sun"></i>
        <div><strong>26°C</strong><small>Partly cloudy · Mumbai</small></div>
      </div>
      <div class="hero-pattern" aria-hidden="true"><i class="fa-solid fa-wheat-awn"></i></div>
    </section>
    <div class="metrics-grid">
      ${metric("fa-people-group",App.farmers.length,"Registered Farmers","+8.2%")}
      ${metric("fa-wheat-awn",App.crops.length,"Active Crops","+4.6%")}
      ${metric("fa-arrow-right-arrow-left",App.transactions.length,"Transactions","12 today")}
      ${metric("fa-circle-exclamation",pending,"Pending Approvals","Needs review")}
      ${metric("fa-ruler-combined",`${totalLand.toFixed(1)} ha`,"Cultivated Area","+2.3%")}
      ${metric("fa-boxes-stacked",totalProduction.toLocaleString("en-IN"),"Production (q)","+8.4%")}
    </div>
    <div class="dashboard-grid">
      <div>
        <div class="chart-card"><div class="card-heading"><h2>Crop Production</h2><select class="form-select form-select-sm w-auto"><option>2026</option><option>2025</option></select></div><div class="chart-wrap"><canvas id="productionChart"></canvas></div></div>
        <div class="dashboard-mini-grid">
          <div class="chart-card"><div class="card-heading"><h2>Rainfall Overview</h2><span class="chart-subtitle">Monthly mm</span></div><div class="mini-chart-wrap"><canvas id="rainfallChart"></canvas></div></div>
          <div class="chart-card"><div class="card-heading"><h2>Crop Distribution</h2><span class="chart-subtitle">By category</span></div><div class="mini-chart-wrap"><canvas id="cropDistributionChart"></canvas></div></div>
        </div>
        <div class="table-card"><div class="table-card-header"><h2>Recent Transactions</h2><a href="#transactions" class="small">View all</a></div>${App.table(["ID","Farmer","Crop","Type","Amount","Status"],App.transactions.slice(0,5).map(t=>[t.id,t.farmer,t.crop,t.type,`₹${t.total.toLocaleString("en-IN")}`,App.status(t.status)]))}</div>
      </div>
      <div>
        <div class="chart-card"><div class="card-heading"><h2>Mandi Prices</h2></div><div class="chart-wrap"><canvas id="mandiChart"></canvas></div></div>
        <div class="panel-card"><div class="card-heading"><h2>Cold Storage Stock</h2><a href="#weather" class="small">View stock</a></div>
          ${App.stock.map(item=>`<div class="stock-row"><div class="stock-row-head"><strong>${item.name}</strong><span>${item.qty}/${item.capacity} ${item.unit}</span></div><div class="stock-track"><span class="${item.status==="Low"?"low":item.status==="Monitor"?"monitor":"good"}" style="width:${Math.round(item.qty/item.capacity*100)}%"></span></div></div>`).join("")}
        </div>
        <div class="panel-card"><div class="card-heading"><h2>Pending Approvals</h2><span class="status-badge status-pending">${pending}</span></div>
          ${App.transactions.filter(t=>t.status==="Pending").slice(0,3).map(t=>`<div class="activity-item"><span class="activity-icon"><i class="fa-solid fa-file-circle-check"></i></span><div><p><strong>${t.id}</strong> · ₹${t.total.toLocaleString("en-IN")}</p><small>${t.farmer} · ${t.crop}</small></div></div>`).join("")||'<div class="empty-state py-3">No pending approvals</div>'}
        </div>
        <div class="panel-card"><div class="card-heading"><h2>Notifications</h2><a href="#notifications" class="small">View all</a></div>
          ${App.notifications.slice(0,3).map(n=>`<div class="activity-item"><span class="activity-icon"><i class="fa-solid fa-bell"></i></span><div><p>${n.title}</p><small>${n.time}</small></div></div>`).join("")}
        </div>
      </div>
    </div>`;
  renderChart("productionChart","bar",App.crops.map(c=>c.name),App.crops.map(c=>c.production),"rgba(34,197,94,.75)");
  renderChart("mandiChart","line",App.mandis.map(m=>m.name),App.mandis.map(m=>Number(m.price)),"rgba(21,128,61,1)");
  renderChart("rainfallChart","bar",App.rainfall.map(r=>r.month),App.rainfall.map(r=>r.mm),"rgba(54,162,235,.75)");
  const categories=[...new Set(App.crops.map(c=>c.category))];
  const distribution=categories.map(category=>App.crops.filter(c=>c.category===category).length);
  const distributionCtx=document.getElementById("cropDistributionChart");
  if(distributionCtx){
    const chart=new Chart(distributionCtx,{type:"doughnut",data:{labels:categories,datasets:[{data:distribution,backgroundColor:["#14532d","#22c55e","#86efac","#e0b64a","#60a5fa","#a78bfa","#fb7185"],borderWidth:3,borderColor:"#fff"}]},options:{responsive:true,maintainAspectRatio:false,cutout:"68%",plugins:{legend:{position:"bottom",labels:{boxWidth:10,font:{size:10}}}}}});
    App.charts.push(chart);
  }
}
function metric(icon,value,label,trend){return `<div class="metric-card"><div class="metric-icon"><i class="fa-solid ${icon}"></i></div><h3>${value}<span class="trend">${trend}</span></h3><p>${label}</p></div>`}
function renderChart(id,type,labels,data,color){
  const ctx=document.getElementById(id);if(!ctx)return;
  const chart=new Chart(ctx,{type,data:{labels,datasets:[{label:type==="line"?"Price (₹/quintal)":"Production (quintal)",data,borderColor:color,backgroundColor:color,borderWidth:2,fill:type==="line",tension:.35}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,grid:{color:"rgba(128,128,128,.12)"}},x:{grid:{display:false}}}}});
  App.charts.push(chart);
}
