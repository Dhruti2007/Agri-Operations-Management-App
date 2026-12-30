const Validation={
  required(value,message="This field is required"){if(!String(value||"").trim()){return message}return ""},
  email(value){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)?"":"Enter a valid email address"},
  mobile(value){return /^\d{10}$/.test(value)?"":"Enter a 10-digit mobile number"},
  positive(value){return Number(value)>0?"":"Enter a value greater than zero"},
  bindForm(form,submit){
    form.addEventListener("submit",event=>{
      event.preventDefault();
      if(!form.checkValidity()){form.classList.add("was-validated");return}
      submit(new FormData(form));
    });
  }
};
