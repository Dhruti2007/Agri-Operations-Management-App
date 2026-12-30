const Navigation={
  routes:["dashboard","users","farmers","crops","mandis","transactions","approvals","imports","reports","audit","notifications","master","settings","weather"],
  init(){
    window.addEventListener("hashchange",()=>this.route());
    document.querySelectorAll(".nav-item-link").forEach(a=>a.addEventListener("click",()=>document.getElementById("sidebar").classList.remove("open")));
    this.route();
  },
  open(page){location.hash=page},
  route(){
    let page=location.hash.replace("#","")||"dashboard";
    if(!this.routes.includes(page))page="dashboard";
    document.querySelectorAll(".nav-item-link").forEach(a=>a.classList.toggle("active",a.dataset.page===page));
    const renderers={
      dashboard:renderDashboard,users:renderUsers,farmers:renderFarmers,crops:renderCrops,
      mandis:renderMandis,transactions:renderTransactions,approvals:renderApprovals,
      imports:renderImports,reports:renderReports,audit:renderAudit,notifications:renderNotifications,
      master:renderMaster,settings:renderSettings,weather:renderWeather
    };
    App.destroyCharts();
    renderers[page]();
  }
};
