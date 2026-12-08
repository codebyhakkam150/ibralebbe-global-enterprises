import {supabase,configured} from "./supabaseClient.js";
const password=document.getElementById("password");
const passwordToggle=document.getElementById("passwordToggle");
passwordToggle.addEventListener("click",()=>{
    const visible=password.type==="password";
    password.type=visible?"text":"password";
    passwordToggle.setAttribute("aria-label",visible?"Hide password":"Show password");
    passwordToggle.setAttribute("aria-pressed",String(visible));
});
document.getElementById("loginForm").addEventListener("submit",async e=>{e.preventDefault();let m=document.getElementById("loginMessage");
    if(!configured){m.textContent="Connect Supabase first in js/supabaseClient.js.";
        return;}let {error}=await supabase.auth.signInWithPassword({email:document.getElementById("email").value.trim(),password:document.getElementById("password").value});
        if(error){m.textContent=error.message;return;}location.href="admin.html";});
