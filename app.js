function updateSchedule(){
 const now=new Date(),day=now.getDay(),hour=now.getHours();
 document.getElementById("schedule").textContent=(day===6&&hour>=19&&hour<22)?"🔴 LIVE – Das DJ-Set läuft gerade!":"Nächstes Set: Samstag · 19:00 Uhr";
}
updateSchedule();

document.getElementById("requestForm").addEventListener("submit",e=>{
 e.preventDefault();
 document.getElementById("requestMessage").textContent="🔥 Dein Wunsch wurde vorgemerkt!";
 e.target.reset();
});

document.getElementById("birthdayButton").addEventListener("click",()=>{
 const name=document.getElementById("birthdayName").value.trim()||"Geburtstagskind";
 document.getElementById("birthdayResult").innerHTML="<h3>🎉 HAPPY BIRTHDAY, "+name.toUpperCase()+"! 🎂</h3><p>DJ BREEZE wünscht dir eine unvergessliche Feier! 🔥</p>";
 if("speechSynthesis" in window){speechSynthesis.cancel();let s=new SpeechSynthesisUtterance("Happy Birthday "+name+"!");s.lang="de-DE";speechSynthesis.speak(s);}
});

const loginModal=document.getElementById("loginModal"),adminPanel=document.getElementById("adminPanel");
document.getElementById("adminOpen").onclick=()=>loginModal.classList.remove("hidden");
document.getElementById("closeModal").onclick=()=>loginModal.classList.add("hidden");
document.getElementById("closeAdmin").onclick=()=>adminPanel.classList.add("hidden");

document.getElementById("loginButton").onclick=async()=>{
 const password=document.getElementById("adminPassword").value;
 const msg=document.getElementById("loginMessage");
 msg.textContent="Prüfe Passwort …";
 try{
  const res=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password})});
  const data=await res.json();
  if(!res.ok)throw new Error(data.error||"Login fehlgeschlagen");
  loginModal.classList.add("hidden"); adminPanel.classList.remove("hidden");
  document.getElementById("adminPassword").value="";msg.textContent="";
 }catch(e){msg.textContent="❌ "+e.message;}
};