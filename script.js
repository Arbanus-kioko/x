// LOGIN/SIGNUP
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const loginMsg = document.getElementById("loginMsg");
const signupMsg = document.getElementById("signupMsg");

let users = JSON.parse(localStorage.getItem("users") || "{}");

loginTab.onclick = ()=>switchTab("login");
signupTab.onclick = ()=>switchTab("signup");

function switchTab(tab){
  if(tab==="login"){
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
  } else {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
  }
}

signupForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const username=document.getElementById("signupUsername").value.trim();
  const password=document.getElementById("signupPassword").value.trim();

  if(users[username]){
    signupMsg.textContent="❌ Username already exists!";
    return;
  }

  users[username]={password};
  localStorage.setItem("users",JSON.stringify(users));
  signupMsg.textContent="✅ Account created! You can now log in.";
  signupForm.reset();
});

loginForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const username=document.getElementById("loginUsername").value.trim();
  const password=document.getElementById("loginPassword").value.trim();

  if(!users[username] || users[username].password!==password){
    loginMsg.textContent="❌ Invalid username or password";
    return;
  }

  loginMsg.textContent="✅ Logged in successfully!";
  localStorage.setItem("currentUser",username);
  setTimeout(()=>{ window.location.href="feed.html"; },1000);
});
