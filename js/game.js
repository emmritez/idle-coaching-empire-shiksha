import {chapters} from "../data/stages.js";
import {getSave,saveGame} from "./storage.js";

const fresh = {cash:5,xp:0,students:0,centers:0,reputation:0,completed:[]};
export function getGameState(){return getSave() || fresh;}
export function getMissions(){return chapters.flatMap(ch=>ch.stages);}
export function completeMission(id){
  const state=getGameState();
  if(state.completed.includes(id)) return state;
  const mission=getMissions().find(m=>m.id===id);
  if(!mission) return state;
  state.completed.push(id); state.cash+=mission.reward.cash; state.xp+=mission.reward.xp;
  saveGame(state); return state;
}
export function persist(state){saveGame(state);}
