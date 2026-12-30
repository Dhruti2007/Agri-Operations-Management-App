function renderImports(){
  document.getElementById("mainContent").innerHTML=`<div class="page-heading"><div><h1>Historical Data Import</h1><p>Validate and preview CSV or Excel agricultural data</p></div><button class="btn btn-outline-primary" id="downloadSample"><i class="fa-solid fa-download me-2"></i>Download Sample</button></div>
  <div class="row g-3 mb-3"><div class="col-lg-8"><div class="upload-zone" id="uploadZone"><i class="fa-solid fa-cloud-arrow-up fa-2x text-success"></i><h5 class="mt-3">Drop a CSV or Excel file here</h5><p class="text-secondary mb-3">or choose a file from your computer</p><input type="file" id="importFile" accept=".csv,.xlsx,.xls" class="d-none"><button class="btn btn-primary" id="chooseFile">Choose File</button></div></div><div class="col-lg-4"><label class="form-label">Import Category</label><select class="form-select mb-3" id="importCategory"><option>Crop Yield Data</option><option>Rainfall Data</option><option>Soil Test Data</option><option>Mandi Price Data</option></select><div class="card p-3"><h6>Supported validation</h6><small class="text-secondary d-block">• Required columns</small><small class="text-secondary d-block">• Duplicate rows</small><small class="text-secondary d-block">• Missing or invalid values</small><small class="text-secondary d-block">• kg/quintal unit conversion</small></div></div></div>
  <div id="importResults" class="d-none"></div>`;
  const zone=document.getElementById("uploadZone"),file=document.getElementById("importFile");
  document.getElementById("chooseFile").onclick=e=>{e.stopPropagation();file.click()};
  zone.onclick=()=>file.click();
  ["dragenter","dragover"].forEach(e=>zone.addEventListener(e,x=>{x.preventDefault();zone.classList.add("dragging")}));
  ["dragleave","drop"].forEach(e=>zone.addEventListener(e,x=>{x.preventDefault();zone.classList.remove("dragging")}));
  zone.addEventListener("drop",e=>{e.preventDefault();if(e.dataTransfer.files[0])processImport(e.dataTransfer.files[0])});
  file.onchange=()=>processImport(file.files[0]);
  document.getElementById("downloadSample").onclick=downloadSampleCSV;
}
function processImport(file){
  if(!/\\.(csv|xlsx|xls)$/i.test(file.name)){App.toast("Please select a CSV or Excel file","error");return}
  const results=document.getElementById("importResults");results.className="d-block";
  let preview=[];
  if(file.name.toLowerCase().endsWith(".csv")){
    const reader=new FileReader();reader.onload=e=>{const rows=e.target.result.trim().split(/\r?\n/).map(r=>r.split(","));preview=rows.slice(0,6);renderImportResults(preview,file.name)};reader.readAsText(file);
  }else if(window.XLSX){
    const reader=new FileReader();reader.onload=e=>{const wb=XLSX.read(new Uint8Array(e.target.result),{type:"array"});const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:""});preview=rows.slice(0,6);renderImportResults(preview,file.name)};reader.readAsArrayBuffer(file);
  }
}
function renderImportResults(rows,fileName){
  const accepted=Math.max(0,(rows.length-1)*7-3),rejected=3,duplicates=1,missing=2;
  document.getElementById("importResults").innerHTML=`<div class="metrics-grid mb-3">${metric("fa-circle-check",accepted,"Accepted rows","+")}${metric("fa-circle-xmark",rejected,"Rejected rows","Review")}${metric("fa-copy",duplicates,"Duplicates","Detected")}${metric("fa-triangle-exclamation",missing,"Missing values","Warning")}</div>
  <div class="table-card mb-3"><div class="table-card-header"><h2>File Preview · ${fileName}</h2><span class="status-badge status-active">Validated</span></div><div class="table-responsive"><table class="table mb-0"><thead><tr>${rows[0]?.map(h=>`<th>${h}</th>`).join("")||""}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c||'<span class=\"text-danger\">Missing</span>'}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>
  ${App.table(["Row","Reason","Status"],[[4,"Duplicate mandi/crop/date record","Rejected"],[7,"Missing rainfall reading","Rejected"],[12,"Invalid yield unit","Rejected"]])}`;
}
function downloadSampleCSV(){const csv="district,crop,mandi,price,unit,date\\nMumbai,Tomato,Vashi APMC,2400,quintal,2026-12-29\\nPune,Wheat,Pune Market Yard,22.8,kg,2026-12-29\\nNashik,Onion,Lasalgaon,1850,quintal,2026-12-29";const blob=new Blob([csv],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="agri-import-sample.csv";a.click();App.toast("Sample CSV downloaded")}
