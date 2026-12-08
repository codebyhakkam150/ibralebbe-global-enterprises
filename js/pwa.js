const installButton=document.getElementById("installAppBtn");
const installStatus=document.getElementById("installStatus");
let installPrompt=null;

if("serviceWorker" in navigator){
    navigator.serviceWorker.register("/service-worker.js").catch(error=>{
        console.error("Service worker registration failed:",error);
    });
}

if(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true){
    installButton.hidden=true;
}

window.addEventListener("beforeinstallprompt",event=>{
    event.preventDefault();
    installPrompt=event;
});

installButton.addEventListener("click",async()=>{
    if(!installPrompt){
        installStatus.textContent="Open your browser menu and choose Install app or Add to Home Screen.";
        installStatus.hidden=false;
        return;
    }

    try{
        await installPrompt.prompt();
        const choice=await installPrompt.userChoice;
        installStatus.textContent=choice.outcome==="accepted"
            ?"App installed. Find it on your home screen or in your apps."
            :"Installation was cancelled. You can install it later from your browser menu.";
        installStatus.hidden=false;
    }catch(error){
        console.error("App installation prompt failed:",error);
        installStatus.textContent="Could not open the install prompt. Try Install app from your browser menu.";
        installStatus.hidden=false;
    }finally{
        installPrompt=null;
    }
});

window.addEventListener("appinstalled",()=>{
    installPrompt=null;
    installButton.hidden=true;
    installStatus.textContent="App installed. Find it on your home screen or in your apps.";
    installStatus.hidden=false;
});
