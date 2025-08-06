const form = document.getElementById("form");

form.addEventListener("submit", function(event) {
  event.preventDefault()
  let email = document.getElementById("email").value.trim();
  let pasword = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirm-password").value;
 
  if( !email || !password || !confirmPassword) {
    alert("Vui lòng nhập thông tin đầy đủ");
    return;
  }

  if (password !== confirmPassword) {
    alert("Mật khẩu xác nhận không khớp.");
    return;
  }
   
  let accouts = JSON.parse(localStorage.getItem("accout")) || [];
  let emailExists = accouts.some(acc => acc.email = email);
  if (emailExists) {
    alert("Email đã được sử dụng!");
    return;
  }

  let newAccout = {email, password};
  accouts.push(newAccout);
  localStorage.setItem("accouts", JSON.stringify(accounts));


  lert("Đăng ký thành công!");
  form.reset();



});