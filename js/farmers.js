function renderFarmers(){
  const states=[...new Set(App.farmers.map(f=>f.state).filter(Boolean))].sort();
  const districts=[...new Set(App.farmers.map(f=>f.district).filter(Boolean))].sort();
  const totalLand=App.farmers.reduce((sum,f)=>sum+(parseFloat(f.land)||0),0);
  const active=App.farmers.filter(f=>f.status==="Active").length;
  document.getElementById("mainContent").innerHTML=`
    <div class="page-heading"><div><span class="eyebrow">ALL INDIA FARMER NETWORK</span><h1>Farmer Management</h1><p>Manage registered farmers across states, districts and villages</p></div><button class="btn btn-primary" id="addFarmer"><i class="fa-solid fa-plus me-2"></i>Add Farmer</button></div>
    <div class="metrics-grid">
      ${metric("fa-people-group",App.farmers.length,"Registered Farmers","+12.4%")}
      ${metric("fa-user-check",active,"Active Accounts","+8.1%")}
      ${metric("fa-map-location-dot",states.length,"States & Regions","Pan-India")}
      ${metric("fa-ruler-combined",`${totalLand.toFixed(1)} ha`,"Cultivated Area","+3.6%")}
    </div>
    <div class="filter-bar"><input class="form-control" id="farmerSearch" placeholder="Search name, ID or mobile"><select class="form-select" id="stateFilter"><option value="">All states</option>${states.map(state=>`<option>${state}</option>`).join("")}</select><select class="form-select" id="districtFilter"><option value="">All districts</option>${districts.map(district=>`<option>${district}</option>`).join("")}</select><select class="form-select" id="statusFilter"><option value="">All statuses</option><option>Active</option><option>Inactive</option></select></div>
    <div id="farmerTable"></div>`;
  const draw=()=>drawFarmerTable();
  document.getElementById("addFarmer").onclick=()=>farmerModal();
  document.getElementById("farmerSearch").oninput=draw;
  document.getElementById("stateFilter").onchange=draw;
  document.getElementById("districtFilter").onchange=draw;
  document.getElementById("statusFilter").onchange=draw;
  draw();
}
function drawFarmerTable(){
  const search=document.getElementById("farmerSearch")?.value.toLowerCase()||"",
    state=document.getElementById("stateFilter")?.value||"",
    district=document.getElementById("districtFilter")?.value||"",
    status=document.getElementById("statusFilter")?.value||"";
  let rows=App.farmers.filter(f=>
    (!search||`${f.id} ${f.name} ${f.mobile} ${f.state||""}`.toLowerCase().includes(search)) &&
    (!state||f.state===state) &&
    (!district||f.district===district) &&
    (!status||f.status===status)
  );
  const html=App.table(["Farmer ID","Name","Mobile","State","District","Village","Land","Status","Actions"],rows.map(f=>[f.id,f.name,f.mobile,f.state||"Not set",f.district,f.village,f.land,App.status(f.status),`<button class="action-button" title="Profile" onclick="farmerProfile('${f.id}')"><i class="fa-solid fa-eye"></i></button><button class="action-button" title="Edit" onclick="farmerModal('${f.id}')"><i class="fa-solid fa-pen"></i></button><button class="action-button" title="Deactivate" onclick="deactivateFarmer('${f.id}')"><i class="fa-solid fa-user-slash"></i></button>`]));
  document.getElementById("farmerTable").innerHTML=html;
}
function farmerModal(id){
  const f=App.farmers.find(x=>x.id===id)||{id:"",name:"",mobile:"",state:"Maharashtra",district:"Mumbai",village:"",land:"",status:"Active"};
  const states=["Maharashtra","Punjab","Haryana","Uttar Pradesh","Madhya Pradesh","Chhattisgarh","Rajasthan","Gujarat","Telangana","Andhra Pradesh","Karnataka","Kerala","Tamil Nadu","Odisha","West Bengal","Assam","Bihar","Sikkim","Ladakh","Mizoram"];
  const districts=["Mumbai","Pune","Nashik","Aurangabad","Kolhapur","Nagpur","Ludhiana","Amritsar","Fazilka","Karnal","Sirsa","Lucknow","Kanpur Dehat","Varanasi","Sehore","Indore","Raipur","Warangal","Guntur","Mandya","Kottayam","Thanjavur","Erode","Cuttack","Burddhaman","Jorhat","Patna","East Sikkim","Sikar","Jodhpur","Anand","Rajkot","Leh","Aizawl"];
  App.openModal(id?"Edit Farmer":"Add Farmer",`
    <form id="farmerForm" novalidate><div class="row g-3">
      <div class="col-md-6"><label class="form-label">Farmer ID</label><input class="form-control" name="id" value="${f.id||"FAR-"+Math.floor(1000+Math.random()*9000)}" ${id?"readonly":""} required></div>
      <div class="col-md-6"><label class="form-label">Full Name</label><input class="form-control" name="name" value="${f.name}" required minlength="2"></div>
      <div class="col-md-6"><label class="form-label">Mobile Number</label><input class="form-control" name="mobile" value="${f.mobile}" pattern="[0-9]{10}" required></div>
      <div class="col-md-6"><label class="form-label">Email</label><input class="form-control" type="email" name="email" value="${f.email||""}" placeholder="name@example.com"></div>
      <div class="col-md-4"><label class="form-label">State</label><select class="form-select" name="state">${states.map(state=>`<option ${f.state===state?"selected":""}>${state}</option>`).join("")}</select></div>
      <div class="col-md-4"><label class="form-label">District</label><select class="form-select" name="district">${districts.map(district=>`<option ${f.district===district?"selected":""}>${district}</option>`).join("")}</select></div>
      <div class="col-md-4"><label class="form-label">Village</label><input class="form-control" name="village" value="${f.village}" required></div>
      <div class="col-md-4"><label class="form-label">Land Area</label><input class="form-control" name="land" value="${f.land}" placeholder="3.5 ha" required></div>
      <div class="col-md-6"><label class="form-label">Account Status</label><select class="form-select" name="status"><option ${f.status==="Active"?"selected":""}>Active</option><option ${f.status==="Inactive"?"selected":""}>Inactive</option></select></div>
    </div><div class="text-end mt-4"><button class="btn btn-light me-2" data-bs-dismiss="modal">Cancel</button><button class="btn btn-primary" type="submit">${id?"Save Changes":"Add Farmer"}</button></div></form>`);
  Validation.bindForm(document.getElementById("farmerForm"),data=>{
    const record=Object.fromEntries(data.entries());
    if(id){App.farmer=1;Object.assign(App.farmers.find(x=>x.id===id),record)}else App.farmers.unshift(record);
    App.saveAll();App.closeModal();drawFarmerTable();App.toast(id?"Farmer updated":"Farmer added");
  });
}
function deactivateFarmer(id){const f=App.farmers.find(x=>x.id===id);if(f){f.status=f.status==="Active"?"Inactive":"Active";App.saveAll();drawFarmerTable();App.toast(`Farmer ${f.status==="Inactive"?"deactivated":"activated"}`)}}
function farmerProfile(id){const f=App.farmers.find(x=>x.id===id);if(!f)return;App.openModal("Farmer Profile",`<div class="row g-3"><div class="col-md-4 text-center"><div class="avatar mx-auto" style="width:82px;height:82px;font-size:24px">${f.name.split(" ").map(x=>x[0]).join("")}</div><h5 class="mt-3">${f.name}</h5>${App.status(f.status)}<div class="small text-secondary mt-2">${f.state||"India"}</div></div><div class="col-md-8"><table class="table"><tr><th>ID</th><td>${f.id}</td></tr><tr><th>Mobile</th><td>${f.mobile}</td></tr><tr><th>State</th><td>${f.state||"Not set"}</td></tr><tr><th>District</th><td>${f.district}</td></tr><tr><th>Village</th><td>${f.village}</td></tr><tr><th>Land</th><td>${f.land}</td></tr></table><h6 class="mt-3">Transaction History</h6>${App.table(["ID","Crop","Type","Amount","Status"],App.transactions.filter(t=>t.farmer===f.name).map(t=>[t.id,t.crop,t.type,`₹${t.total.toLocaleString("en-IN")}`,App.status(t.status)]),"No transactions for this farmer")}</div></div>`)}
