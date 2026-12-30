const DemoStore = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem("agri_demo_" + key)) ?? fallback; }
    catch (_) { return fallback; }
  },
  set(key, value) { localStorage.setItem("agri_demo_" + key, JSON.stringify(value)); },
  remove(key) { localStorage.removeItem("agri_demo_" + key); }
};

if (localStorage.getItem("agri_demo_seed_version") !== "2026-12-v3") {
  ["farmers","crops","mandis","transactions","notifications"].forEach(key =>
    localStorage.removeItem("agri_demo_" + key)
  );
  localStorage.setItem("agri_demo_seed_version","2026-12-v3");
}

const App = {
  modal: null,
  charts: [],
  farmers: DemoStore.get("farmers", [
    {id:"FAR-1001",name:"Arjun Patil",mobile:"9876543210",state:"Maharashtra",district:"Mumbai",village:"Vashi",land:"3.5 ha",status:"Active"},
    {id:"FAR-1002",name:"Meera Deshmukh",mobile:"9876543211",state:"Maharashtra",district:"Pune",village:"Wagholi",land:"2.1 ha",status:"Active"},
    {id:"FAR-1003",name:"Ramesh Pawar",mobile:"9876543212",state:"Maharashtra",district:"Nashik",village:"Lasalgaon",land:"5.8 ha",status:"Active"},
    {id:"FAR-1004",name:"Sunita Jadhav",mobile:"9876543213",state:"Maharashtra",district:"Aurangabad",village:"Paithan",land:"1.8 ha",status:"Inactive"},
    {id:"FAR-1005",name:"Kiran More",mobile:"9876543214",state:"Maharashtra",district:"Kolhapur",village:"Rankala",land:"4.2 ha",status:"Active"},
    {id:"FAR-1006",name:"Anita Shinde",mobile:"9823014567",state:"Maharashtra",district:"Nagpur",village:"Kalmeshwar",land:"6.3 ha",status:"Active"},
    {id:"FAR-1007",name:"Vikas Kale",mobile:"9765432108",state:"Maharashtra",district:"Pune",village:"Baramati",land:"2.8 ha",status:"Active"},
    {id:"FAR-1008",name:"Priya Gaikwad",mobile:"9890812345",state:"Maharashtra",district:"Nashik",village:"Niphad",land:"3.9 ha",status:"Active"},
    {id:"FAR-2001",name:"Balram Singh",mobile:"9412012345",state:"Punjab",district:"Ludhiana",village:"Baddowal",land:"7.2 ha",status:"Active"},
    {id:"FAR-2002",name:"Harpreet Kaur",mobile:"9876112345",state:"Punjab",district:"Amritsar",village:"Jandiala Guru",land:"4.8 ha",status:"Active"},
    {id:"FAR-2003",name:"Gurmeet Singh",mobile:"9501012345",state:"Punjab",district:"Fazilka",village:"Abohar",land:"9.1 ha",status:"Active"},
    {id:"FAR-2004",name:"Sukhdev Kumar",mobile:"9815012345",state:"Haryana",district:"Karnal",village:"Taraori",land:"5.6 ha",status:"Active"},
    {id:"FAR-2005",name:"Pooja Devi",mobile:"8930112345",state:"Haryana",district:"Sirsa",village:"Ding",land:"3.4 ha",status:"Active"},
    {id:"FAR-3001",name:"Ravi Kumar",mobile:"9415012345",state:"Uttar Pradesh",district:"Lucknow",village:"Mohanlalganj",land:"4.1 ha",status:"Active"},
    {id:"FAR-3002",name:"Shanti Yadav",mobile:"9451012345",state:"Uttar Pradesh",district:"Kanpur Dehat",village:"Akbarpur",land:"2.7 ha",status:"Inactive"},
    {id:"FAR-3003",name:"Mahesh Singh",mobile:"9935012345",state:"Uttar Pradesh",district:"Varanasi",village:"Cholapur",land:"3.8 ha",status:"Active"},
    {id:"FAR-3004",name:"Rajendra Patel",mobile:"9425012345",state:"Madhya Pradesh",district:"Sehore",village:"Ashta",land:"8.6 ha",status:"Active"},
    {id:"FAR-3005",name:"Kamla Bai",mobile:"9425019876",state:"Madhya Pradesh",district:"Indore",village:"Depalpur",land:"3.2 ha",status:"Active"},
    {id:"FAR-3006",name:"Dinesh Rawat",mobile:"9479012345",state:"Chhattisgarh",district:"Raipur",village:"Tilda",land:"6.5 ha",status:"Active"},
    {id:"FAR-4001",name:"Lakshman Reddy",mobile:"9849012345",state:"Telangana",district:"Warangal",village:"Parvathagiri",land:"5.4 ha",status:"Active"},
    {id:"FAR-4002",name:"Venkata Rao",mobile:"9440012345",state:"Andhra Pradesh",district:"Guntur",village:"Tenali",land:"4.9 ha",status:"Active"},
    {id:"FAR-4003",name:"Saraswathi N",mobile:"9986012345",state:"Karnataka",district:"Mandya",village:"Maddur",land:"3.7 ha",status:"Active"},
    {id:"FAR-4004",name:"Joseph Mathew",mobile:"9447012345",state:"Kerala",district:"Kottayam",village:"Vaikom",land:"1.6 ha",status:"Active"},
    {id:"FAR-4005",name:"Murugan K",mobile:"9842012345",state:"Tamil Nadu",district:"Thanjavur",village:"Orathanadu",land:"4.3 ha",status:"Active"},
    {id:"FAR-4006",name:"Anjalidevi S",mobile:"9566012345",state:"Tamil Nadu",district:"Erode",village:"Modakurichi",land:"3.1 ha",status:"Active"},
    {id:"FAR-5001",name:"Ramchandra Das",mobile:"9437012345",state:"Odisha",district:"Cuttack",village:"Salepur",land:"2.9 ha",status:"Active"},
    {id:"FAR-5002",name:"Tapan Mandal",mobile:"9434012345",state:"West Bengal",district:"Burddhaman",village:"Katwa",land:"3.6 ha",status:"Active"},
    {id:"FAR-5003",name:"Dipak Nath",mobile:"9435012345",state:"Assam",district:"Jorhat",village:"Mariani",land:"2.2 ha",status:"Active"},
    {id:"FAR-5004",name:"Bir Singh",mobile:"9436012345",state:"Bihar",district:"Patna",village:"Maner",land:"3.3 ha",status:"Active"},
    {id:"FAR-5005",name:"Nirmal Bhujel",mobile:"9775012345",state:"Sikkim",district:"East Sikkim",village:"Pakyong",land:"1.4 ha",status:"Active"},
    {id:"FAR-6001",name:"Mohan Lal",mobile:"9418012345",state:"Rajasthan",district:"Sikar",village:"Laxmangarh",land:"10.8 ha",status:"Active"},
    {id:"FAR-6002",name:"Geeta Choudhary",mobile:"9414012345",state:"Rajasthan",district:"Jodhpur",village:"Bilara",land:"5.1 ha",status:"Inactive"},
    {id:"FAR-6003",name:"Ishwar Patel",mobile:"9427012345",state:"Gujarat",district:"Anand",village:"Khambhat",land:"4.7 ha",status:"Active"},
    {id:"FAR-6004",name:"Bhavani Jadeja",mobile:"9879012345",state:"Gujarat",district:"Rajkot",village:"Jetpur",land:"6.2 ha",status:"Active"},
    {id:"FAR-6005",name:"Tsering Dorje",mobile:"9418019876",state:"Ladakh",district:"Leh",village:"Nubra",land:"1.1 ha",status:"Active"},
    {id:"FAR-6006",name:"Lalhmangaiha",mobile:"9436112345",state:"Mizoram",district:"Aizawl",village:"Sairang",land:"1.9 ha",status:"Active"}
  ]),
  crops: DemoStore.get("crops", [
    {id:"CRP-101",name:"Rice",category:"Cereal",season:"Kharif",production:4200,unit:"Quintal",district:"Mumbai",farmer:"Arjun Patil",yield:"28 q/ha"},
    {id:"CRP-102",name:"Wheat",category:"Cereal",season:"Rabi",production:3150,unit:"Quintal",district:"Pune",farmer:"Meera Deshmukh",yield:"24 q/ha"},
    {id:"CRP-103",name:"Tomato",category:"Vegetable",season:"Zaid",production:1890,unit:"Quintal",district:"Nashik",farmer:"Ramesh Pawar",yield:"32 q/ha"},
    {id:"CRP-104",name:"Cotton",category:"Fiber",season:"Kharif",production:2740,unit:"Quintal",district:"Aurangabad",farmer:"Sunita Jadhav",yield:"18 q/ha"},
    {id:"CRP-105",name:"Soybean",category:"Oilseed",season:"Kharif",production:2280,unit:"Quintal",district:"Nagpur",farmer:"Anita Shinde",yield:"21 q/ha"},
    {id:"CRP-106",name:"Sugarcane",category:"Cash Crop",season:"Annual",production:8650,unit:"Quintal",district:"Kolhapur",farmer:"Kiran More",yield:"760 q/ha"},
    {id:"CRP-107",name:"Onion",category:"Vegetable",season:"Rabi",production:3460,unit:"Quintal",district:"Nashik",farmer:"Priya Gaikwad",yield:"36 q/ha"},
    {id:"CRP-108",name:"Chickpea",category:"Pulse",season:"Rabi",production:1620,unit:"Quintal",district:"Pune",farmer:"Vikas Kale",yield:"16 q/ha"}
  ]),
  mandis: DemoStore.get("mandis", [
    {id:"MND-201",name:"Vashi APMC",district:"Mumbai",location:"Vashi, Navi Mumbai",crop:"Tomato",price:"2400",unit:"Quintal",date:"2026-12-29"},
    {id:"MND-202",name:"Pune Market Yard",district:"Pune",location:"Market Yard, Pune",crop:"Wheat",price:"2280",unit:"Quintal",date:"2026-12-29"},
    {id:"MND-203",name:"Lasalgaon Mandi",district:"Nashik",location:"Lasalgaon",crop:"Onion",price:"1850",unit:"Quintal",date:"2026-12-29"},
    {id:"MND-204",name:"Kolhapur Mandi",district:"Kolhapur",location:"Rajaram Road",crop:"Sugarcane",price:"350",unit:"Quintal",date:"2026-12-29"},
    {id:"MND-205",name:"Kalmeshwar Mandi",district:"Nagpur",location:"Kalmeshwar",crop:"Soybean",price:"4650",unit:"Quintal",date:"2026-12-29"},
    {id:"MND-206",name:"Baramati Mandi",district:"Pune",location:"Baramati",crop:"Chickpea",price:"5950",unit:"Quintal",date:"2026-12-29"},
    {id:"MND-207",name:"Niphad Mandi",district:"Nashik",location:"Niphad",crop:"Onion",price:"1920",unit:"Quintal",date:"2026-12-29"}
  ]),
  transactions: DemoStore.get("transactions", [
    {id:"TXN-5001",farmer:"Arjun Patil",crop:"Rice",type:"Purchase",quantity:25,unit:"Quintal",price:2200,total:55000,status:"Pending",date:"2026-12-29"},
    {id:"TXN-5002",farmer:"Meera Deshmukh",crop:"Wheat",type:"Sale",quantity:18,unit:"Quintal",price:2300,total:41400,status:"Approved",date:"2026-12-28"},
    {id:"TXN-5003",farmer:"Ramesh Pawar",crop:"Tomato",type:"Purchase",quantity:12,unit:"Quintal",price:2400,total:28800,status:"Rejected",date:"2026-12-27"},
    {id:"TXN-5004",farmer:"Kiran More",crop:"Cotton",type:"Sale",quantity:30,unit:"Quintal",price:7100,total:213000,status:"Pending",date:"2026-12-26"},
    {id:"TXN-5005",farmer:"Anita Shinde",crop:"Soybean",type:"Purchase",quantity:42,unit:"Quintal",price:4650,total:195300,status:"Approved",date:"2026-12-25"},
    {id:"TXN-5006",farmer:"Priya Gaikwad",crop:"Onion",type:"Sale",quantity:38,unit:"Quintal",price:1920,total:72960,status:"Pending",date:"2026-12-24"},
    {id:"TXN-5007",farmer:"Vikas Kale",crop:"Chickpea",type:"Purchase",quantity:20,unit:"Quintal",price:5950,total:119000,status:"Approved",date:"2026-12-23"}
  ]),
  notifications: DemoStore.get("notifications", [
    {id:1,title:"Transaction awaiting approval",message:"TXN-5001 requires manager review.",category:"Approval",time:"12 minutes ago",read:false},
    {id:2,title:"Import completed",message:"42 mandi price rows accepted.",category:"Import",time:"1 hour ago",read:true},
    {id:3,title:"Low stock alert",message:"Cold Storage Bay 2 is below 20%.",category:"Stock",time:"Yesterday",read:false},
    {id:4,title:"Daily summary ready",message:"Yesterday's transaction summary is available.",category:"Summary",time:"Yesterday",read:false},
    {id:5,title:"Rainfall threshold exceeded",message:"Nashik recorded 278 mm this month.",category:"Weather",time:"2 days ago",read:true},
    {id:6,title:"Soil report uploaded",message:"New test results received for Paithan village.",category:"Soil",time:"3 days ago",read:false}
  ]),
  rainfall: [
    {month:"Jul",mm:286},{month:"Aug",mm:341},{month:"Sep",mm:278},
    {month:"Oct",mm:92},{month:"Nov",mm:18},{month:"Dec",mm:4}
  ],
  stock: [
    {name:"Wheat",qty:18,capacity:120,unit:"q",status:"Low"},
    {name:"Rice",qty:42,capacity:150,unit:"q",status:"Monitor"},
    {name:"Tomato",qty:96,capacity:120,unit:"q",status:"Good"},
    {name:"Soybean",qty:118,capacity:140,unit:"q",status:"Good"}
  ],
  init() {
    this.modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("demoModal"));
    this.bindGlobal();
    Navigation.init();
  },
  bindGlobal() {
    document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
    document.getElementById("themeToggle").addEventListener("click", () => {
      document.body.classList.toggle("dark");
      DemoStore.set("darkMode", document.body.classList.contains("dark"));
      document.getElementById("themeToggle").innerHTML = document.body.classList.contains("dark") ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
    if (DemoStore.get("darkMode", false)) document.body.classList.add("dark");
    document.getElementById("topNotificationButton").addEventListener("click", () => Navigation.open("notifications"));
    this.bindSearch();
  },
  bindSearch() {
    const input=document.getElementById("globalSearch"), box=document.getElementById("searchResults");
    input.addEventListener("input", () => {
      const term=input.value.trim().toLowerCase();
      if(term.length<2){box.classList.add("d-none");return;}
      const items=[
        ...this.farmers.map(v=>({type:"Farmer",label:v.name,page:"farmers",id:v.id})),
        ...this.crops.map(v=>({type:"Crop",label:v.name,page:"crops",id:v.id})),
        ...this.mandis.map(v=>({type:"Mandi",label:v.name,page:"mandis",id:v.id})),
        ...this.transactions.map(v=>({type:"Transaction",label:v.id,page:"transactions",id:v.id}))
      ].filter(v=>`${v.label} ${v.id} ${v.type}`.toLowerCase().includes(term)).slice(0,8);
      box.innerHTML=items.length?items.map(v=>`<button class="search-result" data-page="${v.page}"><strong>${v.label}</strong><small class="text-secondary d-block">${v.type} · ${v.id}</small></button>`).join(""):'<div class="p-3 text-secondary small">No results found</div>';
      box.classList.remove("d-none");
      box.querySelectorAll("button").forEach(b=>b.onclick=()=>{Navigation.open(b.dataset.page);box.classList.add("d-none");input.value="";});
    });
  },
  openModal(title, html) {
    document.getElementById("demoModalTitle").textContent=title;
    document.getElementById("demoModalBody").innerHTML=html;
    this.modal.show();
  },
  closeModal() { this.modal.hide(); },
  toast(message, type="success") {
    const el=document.createElement("div");
    el.className=`toast align-items-center text-white bg-${type==="error"?"danger":"success"} border-0 show`;
    el.innerHTML=`<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
    document.getElementById("toastContainer").appendChild(el);
    setTimeout(()=>el.remove(),3500);
  },
  destroyCharts(){this.charts.forEach(c=>c.destroy());this.charts=[]},
  status(value){return `<span class="status-badge status-${String(value).toLowerCase()}">${value}</span>`},
  table(headers, rows, empty="No records found") {
    return `<div class="table-card"><div class="table-responsive"><table class="table align-middle mb-0"><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${headers.length}" class="empty-state">${empty}</td></tr>`}</tbody></table></div></div>`;
  },
  saveAll(){DemoStore.set("farmers",this.farmers);DemoStore.set("crops",this.crops);DemoStore.set("mandis",this.mandis);DemoStore.set("transactions",this.transactions);DemoStore.set("notifications",this.notifications)}
};

document.addEventListener("DOMContentLoaded",()=>App.init());
