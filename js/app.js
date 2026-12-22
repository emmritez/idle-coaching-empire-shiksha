import {getProfile,saveProfile,setSession,hasSession,clearSession} from "./storage.js";
import {getGameState,getMissions,completeMission} from "./game.js";

const $=id=>document.getElementById(id);
const login=$("login-screen"), game=$("game-screen"), form=$("login-form");
function showGame(profile){
  login.classList.add("hidden");game.classList.remove("hidden");
  $("welcome-name").textContent=profile.name;$("profile-name").textContent=profile.name;
  render();
}
function render(){
  const s=getGameState();$("cash-value").textContent="$"+s.cash.toLocaleString("en-US");
  $("level-value").textContent=`${Math.floor(s.xp/100)+1} · ${s.xp} XP`;
  $("student-count").textContent=s.students;$("center-count").textContent=s.centers;$("reputation-value").textContent=s.reputation;
  const missions=getMissions();const list=$("mission-list");list.innerHTML="";
  missions.forEach((m)=>{
    const done=s.completed.includes(m.id);
    const item=document.createElement("div");item.className="mission";
    item.innerHTML=`<div class="mission-icon">${done?"✓":"✦"}</div><div><strong>${m.title}</strong><small>${m.objective}</small></div><div class="mission-reward">${done?"COMPLETED":`+${m.reward.xp} XP`}</div>`;
    if(!done){item.title="Click to complete this Phase 1 preview objective";item.style.cursor="pointer";item.addEventListener("click",()=>{completeMission(m.id);render();});}
    list.appendChild(item);
  });
  const done=s.completed.length;$("mission-list").previousElementSibling?.querySelector?.(".count-tag");
  document.querySelector(".count-tag").textContent=`${done} / ${missions.length}`;
}
form.addEventListener("submit",e=>{
  e.preventDefault();const name=$("player-name").value.trim();const pin=$("player-pin").value.trim();
  if(!name||!/^[0-9]{4}$/.test(pin)){$("login-error").textContent="Enter a player name and a 4-digit PIN.";return;}
  const existing=getProfile();
  if(existing && existing.name.toLowerCase()===name.toLowerCase() && existing.pin!==pin){$("login-error").textContent="Incorrect PIN for this local profile.";return;}
  if(existing && existing.name.toLowerCase()!==name.toLowerCase()){$("login-error").textContent="This device already has a local profile. Use its player name, or clear this browser's site data to reset the preview.";return;}
  const profile=existing||{name,pin,createdAt:new Date().toISOString()};
  saveProfile(profile);setSession();$("login-error").textContent="";showGame(profile);
});
$("logout-btn").addEventListener("click",()=>{clearSession();game.classList.add("hidden");login.classList.remove("hidden");});
const p=getProfile();if(p&&hasSession())showGame(p);
