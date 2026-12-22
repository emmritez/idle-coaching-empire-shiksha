const PROFILE_KEY = "ice_shiksha_profile_v1";
const SAVE_KEY = "ice_shiksha_save_v1";

export function getProfile(){ try{return JSON.parse(localStorage.getItem(PROFILE_KEY));}catch{return null;} }
export function saveProfile(profile){localStorage.setItem(PROFILE_KEY,JSON.stringify(profile));}
export function getSave(){try{return JSON.parse(localStorage.getItem(SAVE_KEY));}catch{return null;}}
export function saveGame(state){localStorage.setItem(SAVE_KEY,JSON.stringify(state));}
export function clearSession(){sessionStorage.removeItem("ice_shiksha_active");}
export function setSession(){sessionStorage.setItem("ice_shiksha_active","1");}
export function hasSession(){return sessionStorage.getItem("ice_shiksha_active")==="1";}
