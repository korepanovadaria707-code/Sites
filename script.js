function setRole(role){
  localStorage.setItem("role", role);
  window.location.href = "task.html";
}

function getRole(){
  return localStorage.getItem("role");
}

function checkAnswer(correct, inputId, letter){
  let val = document.getElementById(inputId).value.toLowerCase().trim();

  if(val.includes(correct)){
    document.getElementById("msg").innerHTML = "✅ Доступ разрешен!";
    document.getElementById("msg").style.color = "#10b981";
    
    // Показываем часть шифра
    document.getElementById("cipher-box").style.display = "block";
    document.getElementById("letter-display").innerText = letter;
    
    // Скрываем поле ввода и кнопку
    document.getElementById(inputId).style.display = "none";
    event.target.style.display = "none";
  } else {
    document.getElementById("msg").innerText = "❌ Ошибка. Система заблокирована. Попробуйте снова.";
    document.getElementById("msg").style.color = "#ef4444";
  }
}

function verifyFinalCode() {
    let code = document.getElementById("final-code").value.toUpperCase().trim();
    if(code === "LOVE") {
        document.getElementById("final-input-area").style.display = "none";
        document.getElementById("victory-message").style.display = "block";
    } else {
        alert("Неверный код! CoreNet все еще под угрозой.");
    }
}