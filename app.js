'use strict';
/* FIX_PREP_UNBLOCK_2026 */
/* ===== STORAGE ===== */
const K={s:'scofield.session',h:'scofield.history',g:'scofield.guinness',gh:'scofield.guinness.history',p:'scofield.prefs',c:'scofield.cfg'};
const Store={ok:true,
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){this.ok=false;return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){this.ok=false}},
  del(k){try{localStorage.removeItem(k)}catch(e){this.ok=false}}};

/* PLACEHOLDER_FULL_FILE_SEE_NEXT_COMMIT */
console.error('INCOMPLETE DEPLOY - please wait for full file');
