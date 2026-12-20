/** Passable Media Player Card v2.0.6 | Material 3 Expressive Lit Custom Card */
"use strict";(()=>{function ft(i,r,t){i/=255,r/=255,t/=255;let c=Math.max(i,r,t),u=Math.min(i,r,t),e=0,a=0,n=(c+u)/2;if(c!==u){let s=c-u;switch(a=n>.5?s/(2-c-u):s/(c+u),c){case i:e=(r-t)/s+(r<t?6:0);break;case r:e=(t-i)/s+2;break;default:e=(i-r)/s+4;break}e/=6}return[Math.round(e*360),Math.round(a*100),Math.round(n*100)]}var R=new Map,vt=40;function gt(i,r){if(R.size>=vt){let t=R.keys().next().value;t!==void 0&&R.delete(t)}R.set(i,r)}function ue(i){if(i.startsWith("/")||i.startsWith("data:")||i.startsWith("blob:"))return!0;if(typeof window<"u"&&window.location?.origin)try{return new URL(i,window.location.origin).origin===window.location.origin}catch{return!1}return!1}function bt(i,r,t){let c=document.createElement("canvas");c.width=24,c.height=24;let u=c.getContext("2d");if(!u)return null;u.drawImage(i,0,0,24,24);let e=u.getImageData(0,0,24,24).data,a=new Map,n=new Map;for(let f=0;f<e.length;f+=4){if(e[f+3]<180)continue;let[m,w,b]=ft(e[f],e[f+1],e[f+2]);if(b<12||b>92)continue;let x=Math.floor(m/15)*15,g=w/100,_=g*g+.15,k=n.get(x)||{score:0,hSum:0,sSum:0,count:0};if(k.score+=_,k.hSum+=m,k.sSum+=w,k.count+=1,n.set(x,k),w>=18&&b>=15&&b<=85){let y=a.get(x)||{score:0,hSum:0,sSum:0,count:0};y.score+=_,y.hSum+=m,y.sSum+=w,y.count+=1,a.set(x,y)}}let s=a.size>0?a:n;if(s.size===0)return null;let l=null;if(s.forEach(f=>{(!l||f.score>l.score)&&(l=f)}),!l)return null;let o=Math.round(l.hSum/l.count),d=Math.round(l.sSum/l.count);if(t){let f=Math.max(22,Math.min(46,d)),v=Math.max(52,Math.min(82,d));return{url:r,dark:!0,bg:`hsl(${o}, ${f}%, 13%)`,surface:`hsl(${o}, ${Math.max(16,f-4)}%, 17%)`,surfaceHigh:`hsl(${o}, ${Math.max(16,f-2)}%, 22%)`,surfaceHighest:`hsl(${o}, ${f}%, 28%)`,accent:`hsl(${o}, ${v}%, 74%)`,onBg:`hsl(${o}, 20%, 92%)`,onMuted:`hsl(${o}, 14%, 72%)`,trackBg:`hsl(${o}, ${Math.max(18,Math.min(38,d))}%, 26%)`,outline:`hsla(${o}, ${f}%, 72%, 0.22)`,primaryContainer:`hsla(${o}, ${v}%, 58%, 0.28)`,onPrimaryContainer:`hsl(${o}, ${Math.min(88,v+10)}%, 90%)`}}let p=Math.max(24,Math.min(48,d)),h=Math.max(55,Math.min(80,d));return{url:r,dark:!1,bg:`hsl(${o}, ${p}%, 92%)`,surface:`hsl(${o}, ${Math.max(18,p-4)}%, 88%)`,surfaceHigh:`hsl(${o}, ${p}%, 84%)`,surfaceHighest:`hsl(${o}, ${p}%, 79%)`,accent:`hsl(${o}, ${h}%, 38%)`,onBg:`hsl(${o}, 25%, 14%)`,onMuted:`hsl(${o}, 18%, 34%)`,trackBg:`hsl(${o}, ${p}%, 80%)`,outline:`hsla(${o}, ${p}%, 28%, 0.2)`,primaryContainer:`hsla(${o}, ${h}%, 44%, 0.22)`,onPrimaryContainer:`hsl(${o}, ${h}%, 20%)`}}function pe(i,r,t,c){if(!i){t(null);return}let u=`${r?"d":"l"}:${i}`;if(R.has(u)){t(R.get(u)??null);return}let e=(a,n)=>{let s=new Image;ue(a)||(s.crossOrigin="anonymous");let l=()=>{n&&c&&!ue(a)?c(a).then(o=>{o?e(o,!1):t(null)}).catch(()=>{t(null)}):t(null)};s.onload=()=>{try{let o=bt(s,i,r);gt(u,o),t(o)}catch{l()}},s.onerror=()=>{l()},s.src=a};e(i,!0)}function ae(i){return i?[`--ha-card-background: ${i.bg}`,`--mp-bg: ${i.bg}`,`--mp-surface: ${i.surface}`,`--mp-surface-high: ${i.surfaceHigh}`,`--mp-surface-highest: ${i.surfaceHighest}`,`--mp-accent: ${i.accent}`,`--mp-on-bg: ${i.onBg}`,`--mp-on-muted: ${i.onMuted}`,`--mp-track-bg: ${i.trackBg}`,`--mp-outline: ${i.outline}`,`--mp-primary-container: ${i.primaryContainer}`,`--mp-on-primary-container: ${i.onPrimaryContainer}`].join("; "):""}var I={PAUSE:1,SEEK:2,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS_TRACK:16,NEXT_TRACK:32,TURN_ON:128,TURN_OFF:256,PLAY_MEDIA:512,VOLUME_STEP:1024,SELECT_SOURCE:2048,STOP:4096,CLEAR_PLAYLIST:8192,PLAY:16384,SHUFFLE_SET:32768,BROWSE_MEDIA:131072,REPEAT_SET:262144,GROUPING:524288};var _t=new Set(["audio_delay","balance","bass","treble","sub_gain","subwoofer_gain","subwoofer_level","surround_level","music_surround_level","dialog_level","center_level","height_level","crossfade","loudness","night_sound","night_mode","speech_enhancement","dialog_enhancer","subwoofer_enabled","surround_enabled","surround_music_full_volume","tv_autoplay","ungroup_on_autoplay","touch_controls","status_light","bass_boost","dynamic_volume","dynamic_eq","pure_direct","sound_mode","equalizer","eq_preset","audio_mode","listening_mode"]);function ve(i){return i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Q(i){return i.replace(/\s*\(MA\)\s*$/i,"").trim()||i}function ge(i){return Q(i).replace(/\bLiving Room\b/i,"Living Rm").replace(/\bDining Room\b/i,"Dining Rm").replace(/\bMaster Bedroom\b/i,"Master Bed").replace(/\b's Room\b/i,"'s").replace(/\b Speaker\b/i,"").trim()}function be(i){if(i.layout==="hub"||i.layout==="compact"||i.layout==="mini")return i.layout;let r=String(i.type||"").toLowerCase();return r.includes("chip-media-player-group")?"mini":i.size==="compact"?"compact":Array.isArray(i.media_players)&&i.media_players.length>1||(r.includes("multi-media-player")||r.includes("massive-media-player"))&&Array.isArray(i.media_players)&&i.media_players.length>0?"hub":"compact"}function me(i){return i?Array.isArray(i)?i[0]?.entity_id||null:typeof i=="object"&&i.enabled!==!1&&i.entity_id?i.entity_id:null:null}function he(i,r){if(typeof i=="string"){let c=i.trim();return c?{entity_id:c,name:null,can_be_grouped:!0,media_browser_entity_id:null}:null}let t=(i.entity_id||i.entity||"").trim();return t?{entity_id:t,name:i.name??null,ma_entity_id:i.ma_entity_id??r?.ma_entity_id??null,ma_favorite_button_entity_id:i.ma_favorite_button_entity_id??r?.ma_favorite_button_entity_id??null,speaker_group_entity_id:i.speaker_group_entity_id??r?.speaker_group?.entity_id??null,can_be_grouped:i.can_be_grouped!==!1,media_browser_entity_id:me(i.media_browser)??me(r?.media_browser)??null}:null}function B(i){let r=[];if(Array.isArray(i.media_players)&&i.media_players.length>0)for(let t of i.media_players){let c=he(t);c&&r.push(c)}if(r.length===0){let t=he({entity_id:i.entity_id||i.entity,name:i.name,ma_entity_id:i.ma_entity_id,ma_favorite_button_entity_id:i.ma_favorite_button_entity_id,speaker_group_entity_id:i.speaker_group?.entity_id,can_be_grouped:!0,media_browser:i.media_browser},i);t&&r.push(t)}return r}function A(i,r,t){return i?!!(t?.platform==="music_assistant"||/_ma$/i.test(i)||r?.attributes?.mass_player_type!==void 0||r?.attributes?.app_id==="music_assistant"):!1}function W(i){return i.replace(/^media_player\./i,"").replace(/_ma$/i,"")}function yt(i,r){let t=i.states||{},c=i.entities||{};if(r.ma_entity_id&&t[r.ma_entity_id])return r.ma_entity_id;if(A(r.entity_id,t[r.entity_id],c[r.entity_id]))return r.entity_id;let u=`${r.entity_id}_ma`;if(t[u])return u;let e=c[r.entity_id];if(e?.device_id){let a=Object.keys(c).find(n=>n.startsWith("media_player.")&&n!==r.entity_id&&c[n]?.device_id===e.device_id&&c[n]?.platform==="music_assistant"&&t[n]);if(a)return a}return r.ma_entity_id||null}function wt(i,r,t){let c=i.states||{};if(r.ma_favorite_button_entity_id&&c[r.ma_favorite_button_entity_id])return r.ma_favorite_button_entity_id;let u=W(t||r.entity_id);if(!u)return null;let e=[`button.${u}_ma_favorite_current_song`,`button.${u}_favorite_current_song`];for(let a of e)if(c[a])return a;return r.ma_favorite_button_entity_id||null}function _e(i){if(!i.isPlaying||!i.positionUpdatedAt||i.duration<=0)return Math.max(0,Math.min(i.duration||i.position,i.position));let r=new Date(i.positionUpdatedAt).getTime();if(!Number.isFinite(r))return i.position;let t=Math.max(0,(Date.now()-r)/1e3);return Math.min(i.duration,Math.max(0,i.position+t))}function D(i,r){let t=i?.states||{},c=i?.entities||{},u=t[r.entity_id]||null,e=u?.attributes||{},a=i?yt(i,r):r.ma_entity_id||null,n=a&&t[a]||null,s=n?.attributes||{},l=A(r.entity_id,u,c[r.entity_id]),o=l?null:r.entity_id;if(!o){let z=`media_player.${W(r.entity_id)}`;z!==r.entity_id&&t[z]&&(o=z)}let d=!!(a&&(l||n||r.ma_entity_id)),p=i?wt(i,r,a):r.ma_favorite_button_entity_id||null,h=e.device_class==="tv",f=r.speaker_group_entity_id||r.entity_id,v=t[f]||u,m=Array.isArray(v?.attributes?.group_members)?v.attributes.group_members:[],w=m.length>1&&m[0]!==f,b=Number(e.supported_features??0),x=Number(v?.attributes?.supported_features??b),g=!h&&r.can_be_grouped!==!1&&(x&I.GROUPING)!==0,_=u?.state||"unavailable",k=_!=="off"&&_!=="unavailable"&&_!=="unknown"&&_!=="standby",y=_==="playing",P=_==="paused",E=String(e.media_title||s.media_title||"").trim(),U=String(e.media_artist||s.media_artist||"").trim(),q=String(e.media_album_name||s.media_album_name||"").trim(),V=Q(String(r.name||e.friendly_name||r.entity_id.replace(/^media_player\./,""))),S=E,G="";S?h?G=[e.app_name||e.source,e.media_series_title].filter(Boolean).join(" \xB7 "):G=[U,q].filter(Boolean).join(" \u2022 "):(_==="unavailable"?S="Unavailable":_==="off"||_==="standby"?S="Off":_==="idle"?S="Idle":y?S="Playing":P?S="Paused":S=_.charAt(0).toUpperCase()+_.slice(1),G=h?String(e.source||V):V);let tt=!!(d&&s.media_content_id&&(!e.media_title||s.media_title===e.media_title)),it=d&&s.shuffle!==void 0?!!s.shuffle:!!e.shuffle,te=d&&s.repeat!==void 0?s.repeat:e.repeat,at=te==="one"||te==="all"?te:"off",K=String(e.entity_picture_local||e.entity_picture||s.entity_picture_local||s.entity_picture||""),st=K&&i?.hassUrl&&K.startsWith("/")?i.hassUrl(K):K,rt=typeof e.media_duration=="number"&&e.media_duration>0?e.media_duration:typeof s.media_duration=="number"&&s.media_duration>0?s.media_duration:0,nt=typeof e.media_position=="number"?e.media_position:typeof s.media_position=="number"?s.media_position:0,ot=typeof e.media_position_updated_at=="string"?e.media_position_updated_at:typeof s.media_position_updated_at=="string"?s.media_position_updated_at:null,ie=e.volume_level!==void 0?e.volume_level:v?.attributes?.volume_level,lt=typeof ie=="number"&&Number.isFinite(ie)?Math.round(Math.max(0,Math.min(1,ie))*100):null,ct=!!(e.is_volume_muted??v?.attributes?.is_volume_muted),dt=Array.isArray(e.source_list)?e.source_list.map(z=>String(z)):[],ut=String(e.source||e.app_name||""),pt=d&&a?a:r.entity_id,mt=h?null:r.media_browser_entity_id||a||((b&I.BROWSE_MEDIA)!==0?r.entity_id:null),ht=String(e.icon||(h?"mdi:television":"mdi:speaker"));return{config:r,entityId:r.entity_id,name:V,shortName:ge(V),state:_,isOn:k,isPlaying:y,isPaused:P,isTv:h,stateObj:u,maEntityId:a,maState:n,hardwareEntityId:o,isMass:d,isMaTrackSynced:tt,favoriteButtonId:p,groupCoordinatorId:f,groupMembers:m,isGroupChild:w,supportsGrouping:g,queueEntityId:pt,browserEntityId:mt,title:S,subtitle:G,rawTitle:E,rawArtist:U,rawAlbum:q,artworkUrl:st,duration:rt,position:nt,positionUpdatedAt:ot,volumePct:lt,muted:ct,shuffle:it,repeat:at,source:ut,sourceList:dt,supportedFeatures:b,icon:ht}}function ye(i,r,t,c){if(!i?.states||!r.supportsGrouping)return[];let u=i.states,e=i.entities||{},a=r.groupCoordinatorId,n=new Set(r.groupMembers);n.add(a);let s=(p,h)=>{let f=u[p];if(!f||f.state==="unavailable")return null;let v=String(h||f.attributes?.friendly_name||p),m=Q(v),w=typeof f.attributes?.volume_level=="number"?Math.round(Math.max(0,Math.min(1,f.attributes.volume_level))*100):0,b=p===a;return{entityId:p,name:m,shortName:ge(m),state:f.state,volumePct:w,muted:!!f.attributes?.is_volume_muted,isSelf:b,isGrouped:b||n.has(p)}},l=[],o=new Set,d=(p,h)=>{if(o.has(p))return;let f=s(p,h);f&&(o.add(p),l.push(f))};if(c.length>1){d(a,r.name);for(let p of c){if(p.can_be_grouped===!1)continue;let h=p.speaker_group_entity_id||p.entity_id,f=u[h];!f||f.attributes?.device_class==="tv"||(Number(f.attributes?.supported_features??0)&I.GROUPING)===0||d(h,p.name)}}else{let p=t.speaker_group?.entities?.length?t.speaker_group.entities:t.entities?.length?t.entities:null;if(d(a,r.name),p&&p.length>0)for(let h of p){let f=typeof h=="string"?h:h?.entity,v=typeof h=="string"?null:h?.name;f&&d(f,v)}else{let h=e[a]?.platform,f=A(a,u[a],e[a]);for(let[v,m]of Object.entries(u)){if(!v.startsWith("media_player.")||v===a||!m||m.state==="unavailable"||m.attributes?.device_class==="tv"||(Number(m.attributes?.supported_features??0)&I.GROUPING)===0)continue;let b=e[v]?.platform;if(h&&b){if(b!==h)continue}else if(A(v,m,e[v])!==f)continue;d(v,null)}}}return l.sort((p,h)=>p.isSelf?-1:h.isSelf?1:p.isGrouped!==h.isGrouped?p.isGrouped?-1:1:p.name.localeCompare(h.name)),l}function we(i,r,t,c){if(!r.length)return t.entity_id||t.entity||"";if(!i?.states)return c||t.entity_id||r[0].entity_id;let u=t.options?.player_is_active_when||"playing",e=o=>o?u==="playing_or_paused"?o.state==="playing"||o.state==="paused":o.state==="playing":!1,a=r.map(o=>D(i,o));if(c){let o=a.find(d=>d.entityId===c);if(o&&e(o.stateObj)&&!o.isGroupChild)return o.entityId}let n=a.find(o=>e(o.stateObj)&&!o.isGroupChild);if(n)return n.entityId;let s=a.find(o=>e(o.stateObj));if(s)return s.entityId;if(c&&a.some(o=>o.entityId===c))return c;let l=t.entity_id||t.entity;return l&&r.some(o=>o.entity_id===l)?l:r[0].entity_id}function L(i,r){return String(i.attributes.friendly_name||i.entity_id).localeCompare(String(r.attributes.friendly_name||r.entity_id))}function fe(i){return i?.hidden===!0||i?.entity_category==="diagnostic"}function Y(i,r){let t=Array.from(new Set(r.map(c=>c?.trim()).filter(c=>!!(c&&c.length>0)))).sort((c,u)=>u.length-c.length);for(let c of t){let u=new RegExp(`^${ve(c)}(?:\\s*[-:_]\\s*|\\s+)`,"i"),e=i.replace(u,"").trim();if(e!==i.trim()&&e.length>0)return e}return i.trim()||i}function xe(i,r){let t={numbers:[],switches:[],selects:[],deviceNames:[]};if(!i?.states||!r.entityId)return t;let c=i.states,u=i.entities,e=i.devices,a=new Set,n=!1;if(u){let v=[r.entityId,r.speakerGroupEntityId,r.maEntityId].filter(m=>!!m);for(let m of v){let w=u[m];w?.device_id&&(a.add(w.device_id),A(m,c[m],w)||(n=!0))}if(!n&&A(r.entityId,c[r.entityId],u[r.entityId])){let m=W(r.entityId);if(m){let w=`media_player.${m}`,b=u[w];w!==r.entityId&&b?.device_id&&b.platform!=="music_assistant"&&(a.add(b.device_id),n=!0)}if(!n&&e){let w=new Set;for(let x of a){let g=e[x];if(g?.identifiers)for(let _ of g.identifiers)Array.isArray(_)&&typeof _[1]=="string"&&_[1].length>=6&&w.add(_[1])}let b=c[r.entityId]?.attributes?.active_queue;if(typeof b=="string"&&b.length>=6&&w.add(b),w.size>0)for(let[x,g]of Object.entries(u))x.startsWith("media_player.")&&g&&g.platform!=="music_assistant"&&g.device_id&&e[g.device_id]?.identifiers?.some(y=>Array.isArray(y)&&typeof y[1]=="string"&&w.has(y[1]))&&a.add(g.device_id)}}}let s=[];if(e&&a.size>0)for(let v of a){let m=e[v];m?.name_by_user&&s.push(m.name_by_user),m?.name&&s.push(m.name)}let l=[],o=[],d=[];if(a.size>0&&u){for(let v of Object.values(c)){if(!v?.entity_id||v.state==="unavailable"||v.state==="unknown")continue;let m=v.entity_id,w=m.startsWith("number."),b=m.startsWith("switch."),x=m.startsWith("select.");if(!w&&!b&&!x)continue;let g=u[m];!g?.device_id||!a.has(g.device_id)||fe(g)||(w?l.push(v):b?o.push(v):d.push(v))}return l.sort(L),o.sort(L),d.sort(L),{numbers:l,switches:o,selects:d,deviceNames:s}}let p=W(r.entityId);if(!p)return t;let h=new Set;if(u)for(let[v,m]of Object.entries(u))v.startsWith("media_player.")&&m?.device_id&&h.add(m.device_id);let f=new RegExp(`^(number|switch|select)\\.${ve(p)}_(.+)$`,"i");for(let v of Object.values(c)){if(!v?.entity_id||v.state==="unavailable"||v.state==="unknown")continue;let m=f.exec(v.entity_id);if(!m)continue;let w=m[1].toLowerCase(),b=m[2].toLowerCase();if(_t.has(b)){if(u){let x=u[v.entity_id];if(x&&(fe(x)||x.device_id&&!h.has(x.device_id)))continue}w==="number"?l.push(v):w==="switch"?o.push(v):w==="select"&&d.push(v)}}return l.sort(L),o.sort(L),d.sort(L),{numbers:l,switches:o,selects:d,deviceNames:s}}var j=new Map,se=new Map,X=null,N=null,re=new Map,Z=5,xt=new Set(["artist","album","audiobook","folder","playlist","podcast","track","radio"]);function kt(i){return JSON.stringify(i)}async function M(i,r,t=3e4,c=!1){if(!i.callWS)throw new Error("Home Assistant WebSocket unavailable");let u=kt(r),e=Date.now();if(!c){let n=j.get(u);if(n&&e-n.ts<t)return n.data;let s=se.get(u);if(s)return s}let a=i.callWS(r).then(n=>(j.set(u,{ts:Date.now(),data:n}),n)).finally(()=>{se.delete(u)});return se.set(u,a),a}function $e(i){if(!i){j.clear();return}for(let r of j.keys())i(r)&&j.delete(r)}function O(i){return!!i?.services?.mass_queue}function $(i,r){return!!i?.services?.mass_queue?.[r]}function T(i){if(typeof i=="string"&&i.trim().length>0)return i;if(i&&typeof i=="object"&&"path"in i){let r=i.path;if(typeof r=="string"&&r.trim().length>0)return r}return null}function J(i){let r=T(i.local_image_encoded);if(r)return r;let t=T(i.media_image);if(t)return t;let c=T(i.image);if(c)return c;let e=i.metadata?.images;if(Array.isArray(e)&&e.length>0){let a=e.find(s=>s?.type==="thumb"&&s?.remotely_accessible===!0&&T(s));if(a)return T(a);let n=e.find(s=>s?.type==="thumb"&&T(s));if(n)return T(n);for(let s of e){let l=T(s);if(l)return l}}return null}async function Pe(i,r){if(!r||!O(i))return null;try{let t=await M(i,{type:"mass_queue/download_and_encode_image",url:r},3e5);return typeof t=="string"&&t.length>0?t:null}catch{return null}}async function Me(i,r){if(!r||!O(i))return null;try{return await M(i,{type:"mass_queue/get_info",entity_id:r},3e5)??null}catch{return null}}async function $t(i){let r=Date.now();return X&&r-X.ts<3e5?X.entries:N||(i.callApi?(N=i.callApi("GET","config/config_entries/entry").then(t=>{let c=Array.isArray(t)?t:[];return X={ts:Date.now(),entries:c},c}).catch(()=>[]).finally(()=>{N=null}),N):[])}async function C(i,r,t){if(t&&O(i)){let s=(await Me(i,t))?.entries?.[r];if(s)return s}let u=(await $t(i)).filter(n=>n?.domain===r),a=(u.find(n=>n?.state==="loaded")??u[0])?.entry_id;return typeof a=="string"&&a.length>0?a:null}async function ee(i,r,t=!1){if(!r||!O(i))return null;try{return await M(i,{type:"mass_queue/get_queue_info",entity_id:r},1e4,t)??null}catch{return null}}async function Ee(i,r,t){if(!$(i,"set_autoplay"))throw new Error("mass_queue.set_autoplay is not available");try{await i.callService("mass_queue","set_autoplay",{entity:r,enabled:t})}catch(c){if(!$(i,"send_command"))throw c;let u=await C(i,"mass_queue",r),a=(await Me(i,r))?.queue_id||i.states?.[r]?.attributes?.active_queue;if(!u||!a)throw c;await i.callService("mass_queue","send_command",{config_entry_id:u,command:"player_queues/autoplay",data:{queue_id:a,autoplay_enabled:t}})}}async function Se(i,r,t){if(!$(i,"set_crossfade"))throw new Error("mass_queue.set_crossfade is not available");await i.callService("mass_queue","set_crossfade",{entity:r,enabled:t})}function Pt(i){let r=typeof i.media_title=="string"?i.media_title:typeof i.name=="string"?i.name:"Unknown Track",t=typeof i.media_content_id=="string"?i.media_content_id:typeof i.uri=="string"?i.uri:"",c=typeof i.media_artist=="string"?i.media_artist:void 0;!c&&Array.isArray(i.artists)&&(c=i.artists.map(e=>typeof e?.name=="string"?e.name:"").filter(Boolean).join(", "));let u=typeof i.media_album_name=="string"?i.media_album_name:void 0;if(!u&&i.album&&typeof i.album=="object"){let e=i.album.name;typeof e=="string"&&(u=e)}return{media_title:r,media_content_id:t,duration:typeof i.duration=="number"?i.duration:void 0,media_image:J(i)??void 0,local_image_encoded:typeof i.local_image_encoded=="string"?i.local_image_encoded:void 0,favorite:typeof i.favorite=="boolean"?i.favorite:void 0,media_album_name:u,media_artist:c}}async function Ie(i,r,t,c,u=!1){if(!r||!$(i,"get_queue_items"))return[];let a=(await M(i,{type:"call_service",domain:"mass_queue",service:"get_queue_items",service_data:{entity:r},return_response:!0},2e4,u))?.response?.[r]??[];if(!Array.isArray(a)||a.length===0)return[];let n=i.states?.[r]?.attributes?.media_content_id,s=-1;n&&(s=a.findIndex(d=>d.media_content_id===n)),s<0&&t&&(c&&(s=a.findIndex(d=>d.media_title===t&&d.media_artist===c)),s<0&&(s=a.findIndex(d=>d.media_title===t)));let l=s>=0?a.slice(s):a,o=s>=0;return l.map((d,p,h)=>{let f=o&&p===0,v=o?p>1:p>0;return{id:String(d.queue_item_id||`${p}`),title:String(d.media_title||"Unknown Track"),artist:typeof d.media_artist=="string"?d.media_artist:void 0,album:typeof d.media_album_name=="string"?d.media_album_name:void 0,artworkUrl:J(d)??void 0,uri:typeof d.media_content_id=="string"?d.media_content_id:void 0,duration:typeof d.duration=="number"?d.duration:void 0,favorite:typeof d.favorite=="boolean"?d.favorite:void 0,isPlaying:f,isFirst:p===0,isLast:p===h.length-1,canMoveUp:v,playlistIndex:p}})}async function Ae(i,r,t){await i.callService("mass_queue","play_queue_item",{entity:r,queue_item_id:t})}async function Te(i,r,t){await i.callService("mass_queue","remove_queue_item",{entity:r,queue_item_id:t})}async function Ce(i,r,t){await i.callService("mass_queue","move_queue_item_next",{entity:r,queue_item_id:t})}async function Re(i,r){await i.callService("mass_queue","clear_queue_from_here",{entity:r})}async function Le(i,r){await i.callService("media_player","clear_playlist",{entity_id:r})}async function He(i,r){await i.callService("mass_queue","unfavorite_current_item",{entity:r})}function ne(i,r){let t=typeof i.media_artist=="string"?i.media_artist:void 0;return!t&&Array.isArray(i.artists)&&(t=i.artists.map(c=>typeof c?.name=="string"?c.name:"").filter(Boolean).join(", ")),{item_id:typeof i.item_id=="string"?i.item_id:void 0,name:String(i.name||i.media_title||"Unknown"),uri:String(i.uri||i.media_content_id||""),media_type:String(i.media_type||r),image:J(i),artist:t,duration:typeof i.duration=="number"?i.duration:void 0,favorite:typeof i.favorite=="boolean"?i.favorite:void 0}}async function Oe(i,r,t,c){if(!t.trim())return[];let u=await C(i,"music_assistant",r);if(!u)return[];let a=(await M(i,{type:"call_service",domain:"music_assistant",service:"search",service_data:{name:t.trim(),config_entry_id:u,...c==="all"?{}:{media_type:c},limit:c==="all"?8:40},return_response:!0},12e4))?.response||{},n=[["tracks","track"],["playlists","playlist"],["albums","album"],["artists","artist"],["radio","radio"]],s=[];for(let[l,o]of n){if(c!=="all"&&c!==o)continue;let d=a[l];if(Array.isArray(d))for(let p of d){let h=ne(p,o);h.uri&&s.push(h)}}return s}async function qe(i,r,t){let c=await C(i,"music_assistant",r);if(!c)return[];let u=t==="all"?["playlist","track","album","artist","radio"]:[t],e=[],a=u.map(async n=>{try{let l=(await M(i,{type:"call_service",domain:"music_assistant",service:"get_library",service_data:{config_entry_id:c,media_type:n,favorite:!0,limit:t==="all"?8:24},return_response:!0},12e4))?.response?.items??[];for(let o of l){let d=ne(o,n);d.uri&&e.push(d)}}catch{}});return await Promise.allSettled(a),e}async function ze(i,r){if(!r||!$(i,"get_recommendations"))return[];let c=(await M(i,{type:"call_service",domain:"mass_queue",service:"get_recommendations",service_data:{entity:r},return_response:!0},12e4))?.response;return(Array.isArray(c)?c:Array.isArray(c?.response)?c.response:[]).filter(e=>Array.isArray(e?.items)&&e.items.length>0).map(e=>({name:e.name,item_id:e.item_id,uri:e.uri,items:e.items.map(a=>ne(a,a.media_type||"playlist"))}))}async function H(i,r,t,c,u="play",e){let a=c&&xt.has(c)?c:void 0;await i.callService("music_assistant","play_media",{media_id:t,...a?{media_type:a}:{},enqueue:u,...e!==void 0?{radio_mode:e}:{}},{entity_id:r})}async function oe(i,r,t,c,u,e="replace_next"){let a=t||r;await i.callService("music_assistant","play_media",{media_id:c,media_type:u,radio_mode:!0,enqueue:e},{entity_id:a})}async function Qe(i,r,t){if(!t||!$(i,"get_similar_tracks"))return[];let c=await C(i,"mass_queue",r);if(!c)throw new Error("Could not resolve mass_queue config entry");let e=(await M(i,{type:"call_service",domain:"mass_queue",service:"get_similar_tracks",service_data:{config_entry_id:c,uri:t},return_response:!0},6e4))?.response?.tracks;return Array.isArray(e)?e.map(Pt):[]}async function Be(i,r,t){if(!t||!$(i,"get_similar_artists"))return[];let c=await C(i,"mass_queue",r);if(!c)throw new Error("Could not resolve mass_queue config entry");let e=(await M(i,{type:"call_service",domain:"mass_queue",service:"get_similar_artists",service_data:{config_entry_id:c,uri:t},return_response:!0},6e4))?.response?.artists;return Array.isArray(e)?e.map(a=>({uri:typeof a?.uri=="string"?a.uri:"",name:typeof a?.name=="string"?a.name:"Unknown Artist",image:J(a),favorite:typeof a?.favorite=="boolean"?a.favorite:void 0})).filter(a=>!!a.uri):[]}function F(i){return(i||"").trim().toLowerCase().replace(/\s+/g," ")}function ke(i){let r=F(i);return r&&r.split(/\s*(?:,|&|;|feat\.?|ft\.?)\s*/i).find(Boolean)||""}function De(i,r){let t=(r.trackUri||"").trim().toLowerCase(),c=F(r.title),u=F(r.artist),e=ke(r.artist);return i.filter(a=>{let n=a.media_content_id?.trim().toLowerCase();if(t&&n===t)return!1;if(c&&u&&F(a.media_title)===c){let s=F(a.media_artist),l=ke(a.media_artist);if(s===u||e&&l===e)return!1}return!0})}async function Ne(i,r,t,c,u){let e=i.states?.[r]?.attributes?.media_content_id;if(e&&u)return e;if(!t)return null;let a=await C(i,"music_assistant",r);if(!a)return null;try{let s=(await M(i,{type:"call_service",domain:"music_assistant",service:"search",service_data:{name:t,config_entry_id:a,media_type:"track",limit:5},return_response:!0},6e4))?.response?.tracks??[];if(s.length===0)return null;let l=(c||"").toLowerCase();return(l?s.find(d=>d.artists?.some(p=>p.name&&l.includes(p.name.toLowerCase()))):void 0)?.uri??s[0]?.uri??null}catch{return null}}async function Fe(i,r,t){if(!t)return null;let c=t.split(",")[0]?.trim()||t.trim();if(!c)return null;let u=await C(i,"music_assistant",r);if(!u)return null;try{let a=(await M(i,{type:"call_service",domain:"music_assistant",service:"search",service_data:{name:c,config_entry_id:u,media_type:"artist",limit:5},return_response:!0},6e4))?.response?.artists??[];return a.length===0?null:a.find(s=>s.name?.toLowerCase()===c.toLowerCase())?.uri??a[0]?.uri??null}catch{return null}}async function je(i,r,t,c,u){let e=Array.from(new Set(t.map(d=>d.trim()).filter(Boolean)));if(e.length===0)return{queued:0,total:0};let a=(re.get(r)??0)+1;re.set(r,a);let n=()=>re.get(r)!==a,s=c==="play"?[e[0]]:e.slice(0,Z),l=c==="play"?e.slice(1):e.slice(Z);await H(i,r,s.length===1?s[0]:s,"track",c==="play"?"replace":"add");let o=s.length;u?.(o,e.length);for(let d=0;d<l.length&&!n();d+=Z){let p=l.slice(d,d+Z);try{await H(i,r,p.length===1?p[0]:p,"track","add"),o+=p.length}catch{}n()||u?.(o,e.length)}return{queued:o,total:e.length}}async function Ue(i,r,t){await i.callService("music_assistant","transfer_queue",{source_player:r},{entity_id:t})}function Ve(i,r){let t=[];for(let[c,u]of Object.entries(i.states||{}))!c.startsWith("media_player.")||c===r||!u||u.state==="unavailable"||A(c,u,i.entities?.[c])&&t.push({entityId:c,name:Q(String(u.attributes?.friendly_name||c))});return t.sort((c,u)=>c.name.localeCompare(u.name))}async function Ge(i,r,t,c){if(!i.callWS||!r)return null;let u={type:"media_player/browse_media",entity_id:r};return t&&(u.media_content_type=t),c&&(u.media_content_id=c),i.callWS(u)}async function le(i,r,t,c,u=0){try{if(c){await i.callService("media_player","unjoin",{entity_id:t});return}i.states?.[t]?.state==="off"&&await i.callService("media_player","turn_on",{entity_id:t});let a=i.states?.[r],n=Array.isArray(a?.attributes?.group_members)?a.attributes.group_members.filter(l=>l!==r):[],s=Array.from(new Set([t,...n]));await i.callService("media_player","join",{entity_id:r,group_members:s})}catch(e){if(u<1)return await new Promise(a=>setTimeout(a,900)),le(i,r,t,c,u+1);throw e}}async function Ke(i,r,t){let c=t.filter(u=>u!==r);if(c.length!==0){for(let u of c)i.states?.[u]?.state==="off"&&await i.callService("media_player","turn_on",{entity_id:u});await i.callService("media_player","join",{entity_id:r,group_members:c})}}async function We(i,r,t){let c=t.filter(u=>u!==r);c.length!==0&&await Promise.allSettled(c.map(u=>i.callService("media_player","unjoin",{entity_id:u})))}function Ye(i,r,t,c=!1){let u=Math.max(0,Math.min(1,t/100)),e=i.states?.[r];if(!e||(i.callService("media_player","volume_set",{entity_id:r,volume_level:u}),!c))return;let a=Array.isArray(e.attributes?.group_members)?e.attributes.group_members:[];if(a.length<=1)return;let n=Number(e.attributes?.volume_level??0),s=u-n,l=n>0?u/n:null;for(let o of a){if(o===r)continue;let d=i.states?.[o];if(!d)continue;let p=Number(d.attributes?.volume_level??0),h=l!==null?p*l:p+s,f=Math.max(0,Math.min(1,Number(h.toFixed(3))));i.callService("media_player","volume_set",{entity_id:o,volume_level:f})}}function Xe(i){return i`
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font-family: var(--ha-font-family-body, var(--font-family, inherit));

      /* Material 3 Expressive Surface Hierarchy (Passable Family Parity) */
      --m3-surface-low: var(--md-sys-color-surface-container-low, rgba(128, 128, 128, 0.05));
      --m3-surface: var(--md-sys-color-surface-container, var(--ha-card-background, var(--card-background-color)));
      --m3-surface-high: var(--md-sys-color-surface-container-high, rgba(128, 128, 128, 0.1));
      --m3-surface-highest: var(--md-sys-color-surface-container-highest, rgba(128, 128, 128, 0.16));
      --m3-on-surface: var(--md-sys-color-on-surface, var(--primary-text-color));
      --m3-on-surface-variant: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
      --m3-outline-variant: var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));
      --m3-state-hover: color-mix(in srgb, var(--m3-on-surface) 8%, transparent);
      --m3-state-press: color-mix(in srgb, var(--m3-on-surface) 14%, transparent);

      /* Material 3 Accent & Semantic Roles */
      --m3-primary: var(--md-sys-color-primary, var(--primary-color, #0284c7));
      --m3-on-primary: var(--md-sys-color-on-primary, var(--text-primary-color, #ffffff));
      --m3-primary-container: var(--md-sys-color-primary-container, color-mix(in srgb, var(--m3-primary) 18%, transparent));
      --m3-on-primary-container: var(--md-sys-color-on-primary-container, var(--m3-primary));
      --m3-secondary-container: var(--md-sys-color-secondary-container, color-mix(in srgb, var(--m3-primary) 14%, var(--m3-surface-high)));
      --m3-on-secondary-container: var(--md-sys-color-on-secondary-container, var(--m3-on-surface));
      --m3-good: var(--success-color, #16a34a);
      --m3-warn: var(--warning-color, #ea580c);
      --m3-danger: var(--md-sys-color-error, var(--error-color, #dc2626));

      /* Material 3 Expressive Shape Scale */
      --m3-radius-card: var(--ha-card-border-radius, var(--md-sys-shape-corner-extra-large, 28px));
      --m3-radius-lg: var(--md-sys-shape-corner-large, 16px);
      --m3-radius-md: var(--md-sys-shape-corner-medium, 12px);
      --m3-radius-sm: var(--md-sys-shape-corner-small, 8px);
      --m3-radius-full: var(--md-sys-shape-corner-full, 9999px);

      /* Material 3 Expressive Spring Motion */
      --m3-spatial-fast: var(--md-sys-motion-expressive-spatial-fast, 350ms cubic-bezier(0.42, 1.67, 0.21, 0.9));
      --m3-spatial-default: var(--md-sys-motion-expressive-spatial-default, 500ms cubic-bezier(0.38, 1.21, 0.22, 1));
      --m3-effects-fast: var(--md-sys-motion-expressive-effects-fast, 150ms cubic-bezier(0.31, 0.94, 0.34, 1));
      --m3-effects-default: var(--md-sys-motion-expressive-effects-default, 200ms cubic-bezier(0.34, 0.8, 0.34, 1));
      --m3-focus-ring: var(--wa-focus-ring, 3px solid var(--md-sys-color-secondary, var(--m3-primary)));
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    button:focus-visible,
    input:focus-visible,
    select:focus-visible {
      outline: var(--m3-focus-ring);
      outline-offset: 2px;
    }

    ha-card.mp-card {
      position: relative;
      display: flex;
      flex-direction: column;
      background: var(--mp-bg, var(--m3-surface));
      color: var(--mp-on-bg, var(--m3-on-surface));
      border-radius: var(--m3-radius-card);
      border-width: var(--ha-card-border-width, 1px);
      border-style: var(--ha-card-border-style, solid);
      border-color: var(--ha-card-border-color, var(--mp-outline, var(--m3-outline-variant)));
      box-shadow: var(--ha-card-box-shadow, none);
      overflow: hidden;
      width: 100%;
      transition: background var(--m3-effects-default), color var(--m3-effects-default), border-color var(--m3-effects-default);
    }

    ha-card.mp-card.has-art-palette:not(.transparent-home) {
      background:
        radial-gradient(
          circle at 25% 12%,
          color-mix(in srgb, var(--mp-accent) 18%, transparent),
          transparent 62%
        ),
        var(--mp-bg, var(--m3-surface));
    }

    ha-card.mp-card.transparent-home {
      background: transparent;
      border-color: transparent;
    }

    ha-card.mp-card.mode-panel {
      height: 100%;
      max-height: calc(100vh - 24px - var(--header-height, 16px));
    }

    ha-card.mp-card.mode-in-card {
      border: none;
      box-shadow: none;
      background: var(--mp-bg, transparent);
    }

    /* Hub Layouts */
    .hub-shell {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr) auto;
      height: 100%;
      min-height: 0;
    }

    .hub-shell.desktop {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr) auto;
      grid-template-areas:
        "now right"
        "now nav";
    }

    .hub-now-col {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      overflow-y: auto;
    }

    .hub-shell.desktop .hub-now-col {
      grid-area: now;
      border-right: 1px solid var(--mp-outline, var(--m3-outline-variant));
    }

    .hub-right-col {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    }

    .hub-shell.desktop .hub-right-col {
      grid-area: right;
    }

    .hub-footer {
      display: flex;
      flex-direction: column;
      min-width: 0;
      background: color-mix(in srgb, var(--mp-surface, var(--m3-surface-low)) 88%, transparent);
      border-top: 1px solid var(--mp-outline, var(--m3-outline-variant));
    }

    .hub-shell.desktop .hub-footer {
      grid-area: nav;
    }

    .hub-nav-wrap {
      padding: 8px 12px;
    }

    /* Connected M3 Expressive Tabs (Exact match to passable-room-card.js & passable-controls-card.js) */
    .popup-tabs {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 2px;
      width: 100%;
      flex-shrink: 0;
    }

    .popup-tabs.cols-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .popup-tabs.cols-3 {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .popup-tab {
      position: relative;
      overflow: hidden;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 7px 6px;
      min-height: 40px;
      border-radius: var(--m3-radius-sm);
      background: var(--mp-surface-highest, var(--m3-surface-highest));
      border: 1px solid color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 55%, transparent);
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      font-family: inherit;
      font-size: 12px;
      line-height: 1.15;
      font-weight: 600;
      text-align: center;
      cursor: pointer;
      user-select: none;
      transition:
        border-radius var(--m3-spatial-fast),
        transform var(--m3-spatial-fast),
        background var(--m3-effects-fast),
        color var(--m3-effects-fast),
        border-color var(--m3-effects-fast);
    }

    .popup-tab.inline {
      flex-direction: row;
      gap: 6px;
      min-height: 36px;
      padding: 6px 10px;
    }

    .popup-tab:first-child {
      border-start-start-radius: var(--m3-radius-full);
      border-end-start-radius: var(--m3-radius-full);
    }

    .popup-tab:last-child {
      border-start-end-radius: var(--m3-radius-full);
      border-end-end-radius: var(--m3-radius-full);
    }

    .popup-tab ha-icon {
      --mdc-icon-size: 17px;
      flex-shrink: 0;
    }

    .popup-tab span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .popup-tab:hover {
      background: var(--m3-state-hover);
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    .popup-tab:active {
      border-radius: 10px;
      transform: scale(0.96);
    }

    .popup-tab.active-tab {
      border-radius: var(--m3-radius-full);
      background: var(--mp-primary-container, var(--m3-primary-container));
      color: var(--mp-on-primary-container, var(--m3-on-primary-container));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 45%, transparent);
      font-weight: 700;
    }

    /* Now Playing Pane */
    .now-pane {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 16px;
      height: 100%;
      min-height: 0;
      justify-content: space-between;
    }

    ha-card.mode-in-card .now-pane {
      gap: 10px;
      padding: 12px 14px;
    }

    .now-pane > * {
      flex-shrink: 0;
    }

    .mp-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }

    .room-focus-pill {
      position: relative;
      overflow: hidden;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 10px 6px 12px;
      border-radius: var(--m3-radius-full);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      min-width: 0;
      max-width: 100%;
      transition: transform var(--m3-spatial-fast), background var(--m3-effects-fast), border-radius var(--m3-spatial-fast);
    }

    .room-focus-pill:active {
      transform: scale(0.96);
      border-radius: var(--m3-radius-md);
    }

    .room-focus-pill ha-icon {
      --mdc-icon-size: 18px;
      color: var(--mp-accent, var(--m3-primary));
      flex-shrink: 0;
    }

    .room-focus-pill ha-icon.chev {
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      --mdc-icon-size: 18px;
    }

    .room-focus-pill span.label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .count-accent {
      color: var(--mp-accent, var(--m3-primary));
      font-weight: 700;
    }

    .top-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .icon-circle-btn {
      position: relative;
      overflow: hidden;
      width: 36px;
      height: 36px;
      border-radius: var(--m3-radius-full);
      border: 1px solid transparent;
      background: transparent;
      color: var(--mp-on-bg, var(--m3-on-surface));
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: transform var(--m3-spatial-fast), border-radius var(--m3-spatial-fast), background var(--m3-effects-fast), color var(--m3-effects-fast);
    }

    .icon-circle-btn.filled {
      background: var(--mp-surface-high, var(--m3-surface-high));
      border-color: color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 65%, transparent);
    }

    .icon-circle-btn.lg {
      width: 44px;
      height: 44px;
      --mdc-icon-size: 26px;
    }

    .icon-circle-btn.sm {
      width: 32px;
      height: 32px;
      --mdc-icon-size: 18px;
    }

    .icon-circle-btn ha-icon {
      --mdc-icon-size: 20px;
    }

    .icon-circle-btn.lg ha-icon {
      --mdc-icon-size: 28px;
    }

    .icon-circle-btn:hover {
      background: var(--m3-state-hover);
    }

    .icon-circle-btn:active {
      border-radius: var(--m3-radius-md);
      transform: scale(0.92);
    }

    .icon-circle-btn.accent {
      color: var(--mp-accent, var(--m3-primary));
    }

    .icon-circle-btn.heart-on {
      color: var(--m3-danger);
    }

    .icon-circle-btn.muted {
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .icon-circle-btn.active {
      background: var(--mp-primary-container, var(--m3-primary-container));
      color: var(--mp-on-primary-container, var(--m3-on-primary-container));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 40%, transparent);
    }

    .icon-circle-btn:disabled {
      opacity: 0.4;
      pointer-events: none;
    }

    /* Artwork */
    .art-stage {
      flex: 1 1 0;
      flex-shrink: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 112px;
      padding: 2px 0;
      overflow: hidden;
    }

    .hub-now-col .art-stage {
      width: 100%;
      container-type: size;
    }

    .mp-art-frame {
      width: 100%;
      max-width: 248px;
      max-height: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 22px;
      overflow: hidden;
      position: relative;
      background: var(--mp-surface-high, var(--m3-surface-high));
      border: 1px solid color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 60%, transparent);
      box-shadow: var(--md-sys-elevation-level2, 0 6px 20px rgba(0, 0, 0, 0.22));
    }

    .hub-now-col .mp-art-frame {
      width: min(100cqi, 100cqb, 248px);
      height: min(100cqi, 100cqb, 248px);
      max-width: none;
      max-height: none;
    }

    .mp-art-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mp-art-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      --mdc-icon-size: 64px;
    }

    /* Metadata Row */
    .mp-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }

    .mp-meta-center {
      flex: 1;
      min-width: 0;
      text-align: center;
    }

    .mp-title {
      font-size: 17px;
      font-weight: 700;
      line-height: 1.25;
      color: var(--mp-on-bg, var(--m3-on-surface));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mp-subtitle {
      font-size: 13px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 2px;
    }

    /* Passable Wavy Expressive Progress Bar (Exact match to passable-room-card.js) */
    .mp-progress-wrap {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .progress-hit-area {
      position: relative;
      width: 100%;
      padding: 8px 0;
      margin: -8px 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      min-height: 24px;
      touch-action: none;
    }

    .progress-root {
      position: relative;
      height: 12px;
      width: 100%;
      display: flex;
      align-items: center;
    }

    .inactive-track {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 4px;
      border-radius: 2px;
      background: var(--mp-track-bg, var(--m3-secondary-container));
      pointer-events: none;
    }

    .active-straight {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 4px;
      border-radius: 2px;
      background: var(--mp-accent, var(--m3-primary));
      pointer-events: none;
    }

    .active-wave-clip {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 12px;
      overflow: hidden;
      pointer-events: none;
    }

    .active-wave-svg {
      display: block;
      width: calc(100% + 28px);
      height: 12px;
      animation: wave-scroll 1s linear infinite;
      will-change: transform;
    }

    @keyframes wave-scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-28px); }
    }

    .progress-thumb {
      position: absolute;
      top: 50%;
      width: 4px;
      height: 16px;
      border-radius: var(--m3-radius-full);
      background: var(--mp-accent, var(--m3-primary));
      transform: translate(-50%, -50%);
      pointer-events: none;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      z-index: 2;
    }

    .progress-stop-dot {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: var(--mp-accent, var(--m3-primary));
      pointer-events: none;
    }

    .progress-times {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      font-variant-numeric: tabular-nums;
    }

    /* Transport Controls */
    .mp-transport-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }

    .play-hero-btn {
      position: relative;
      overflow: hidden;
      width: 58px;
      height: 58px;
      border-radius: var(--m3-radius-full);
      border: none;
      background: var(--mp-accent, var(--m3-primary));
      color: var(--mp-bg, var(--m3-on-primary));
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 32px;
      box-shadow: var(--md-sys-elevation-level2, 0 4px 14px rgba(0, 0, 0, 0.24));
      transition: border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast), background var(--m3-effects-fast);
    }

    .play-hero-btn.playing {
      border-radius: 18px;
    }

    .play-hero-btn:active {
      border-radius: 16px;
      transform: scale(0.93);
    }

    /* Passable M3 Expressive Slider (Exact match to passable-room-card.js & passable-controls-card.js) */
    .mp-vol-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .slider-row {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .slider-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      width: 86px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex-shrink: 0;
    }

    .slider-val {
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      width: 38px;
      text-align: right;
      flex-shrink: 0;
    }

    .slider-track {
      position: relative;
      flex: 1;
      min-width: 64px;
      height: 16px;
      border-radius: 8px;
      background: var(--mp-track-bg, var(--m3-secondary-container));
      display: flex;
      align-items: center;
    }

    .slider-track::after {
      content: "";
      position: absolute;
      right: 6px;
      top: 50%;
      transform: translateY(-50%);
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: var(--mp-accent, var(--m3-primary));
      pointer-events: none;
      z-index: 1;
    }

    .slider-track.vol-track::after {
      display: none;
    }

    .slider-fill {
      height: 100%;
      border-radius: 8px 2px 2px 8px;
      background: var(--mp-accent, var(--m3-primary));
      pointer-events: none;
      z-index: 1;
    }

    .vol-sign {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      font-size: 12px;
      font-weight: 800;
      pointer-events: none;
      z-index: 2;
      opacity: 0.72;
      line-height: 1;
    }

    .vol-sign.left {
      left: 7px;
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    .vol-sign.right {
      right: 7px;
      color: var(--mp-accent, var(--m3-primary));
    }

    .dimmer-range {
      position: absolute;
      inset: -8px 0;
      width: 100%;
      height: 32px;
      margin: 0;
      -webkit-appearance: none;
      appearance: none;
      background: transparent;
      cursor: pointer;
      z-index: 3;
    }

    .dimmer-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 4px;
      height: 26px;
      border-radius: var(--m3-radius-full);
      background: var(--mp-accent, var(--m3-primary));
      border: none;
      box-shadow: 0 0 0 3px var(--mp-bg, var(--m3-surface-low));
      transition: width var(--m3-effects-fast), height var(--m3-effects-fast);
    }

    .dimmer-range:active::-webkit-slider-thumb {
      width: 2px;
      height: 30px;
    }

    .dimmer-range::-moz-range-thumb {
      width: 4px;
      height: 26px;
      border-radius: var(--m3-radius-full);
      background: var(--mp-accent, var(--m3-primary));
      border: none;
      box-shadow: 0 0 0 3px var(--mp-bg, var(--m3-surface-low));
    }

    .stepper-btn {
      width: 30px;
      height: 30px;
      border-radius: 10px;
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      font-size: 16px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: transform var(--m3-spatial-fast), background var(--m3-effects-fast);
    }

    .stepper-btn:active {
      transform: scale(0.9);
    }

    /* Inline Quick-Link Speakers & Group Volume Mixer */
    .quick-link-box {
      display: flex;
      flex-direction: column;
      gap: 7px;
      min-width: 0;
    }

    .quick-link-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .quick-link-title {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-weight: 600;
    }

    .quick-link-title ha-icon {
      --mdc-icon-size: 15px;
    }

    .chip-strip {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      padding-bottom: 2px;
    }

    .chip-strip::-webkit-scrollbar {
      display: none;
    }

    .link-chip {
      position: relative;
      overflow: hidden;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 11px;
      border-radius: var(--m3-radius-full);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      transition:
        transform var(--m3-spatial-fast),
        border-radius var(--m3-spatial-fast),
        background var(--m3-effects-fast),
        border-color var(--m3-effects-fast),
        color var(--m3-effects-fast);
    }

    .link-chip ha-icon {
      --mdc-icon-size: 15px;
    }

    .link-chip:active {
      transform: scale(0.95);
      border-radius: var(--m3-radius-md);
    }

    .link-chip.selected {
      background: var(--mp-primary-container, var(--m3-primary-container));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 52%, transparent);
      color: var(--mp-on-primary-container, var(--m3-on-primary-container));
      font-weight: 700;
    }

    .link-chip.busy {
      opacity: 0.6;
      pointer-events: none;
    }

    .text-action-btn {
      background: transparent;
      border: none;
      color: var(--mp-accent, var(--m3-primary));
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: var(--m3-radius-full);
      cursor: pointer;
      white-space: nowrap;
    }

    .text-action-btn:hover {
      background: var(--m3-state-hover);
    }

    .mixer-panel {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: var(--m3-radius-lg);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface, var(--m3-surface-low));
    }

    .mixer-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      font-weight: 700;
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    /* Status Pills & Mini Pills (Passable Parity) */
    .status-pill,
    .mini-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border-radius: var(--m3-radius-full);
      font-weight: 700;
      white-space: nowrap;
      flex-shrink: 0;
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 16%, transparent);
      color: var(--mp-accent, var(--m3-primary));
      border: 1px solid color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 32%, transparent);
    }

    .status-pill {
      font-size: 12px;
      padding: 4px 10px;
    }

    .mini-pill {
      font-size: 12px;
      padding: 2px 8px;
    }

    .mini-pill.playing,
    .status-pill.playing {
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 18%, transparent);
      color: var(--mp-accent, var(--m3-primary));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 42%, transparent);
    }

    .room-row-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .room-title-row {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }

    .mini-pill.neutral,
    .status-pill.neutral {
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      border-color: var(--mp-outline, var(--m3-outline-variant));
    }

    .mini-pill.danger,
    .status-pill.danger {
      background: color-mix(in srgb, var(--m3-danger) 16%, transparent);
      color: var(--m3-danger);
      border-color: color-mix(in srgb, var(--m3-danger) 35%, transparent);
    }

    .icon-well {
      width: 40px;
      height: 40px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 16%, transparent);
      color: var(--mp-accent, var(--m3-primary));
    }

    .icon-well ha-icon {
      --mdc-icon-size: 20px;
    }

    /* Right Pane Views */
    .pane-root {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      overflow: hidden;
    }

    .pane-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 14px;
      border-bottom: 1px solid var(--mp-outline, var(--m3-outline-variant));
      flex-shrink: 0;
    }

    .pane-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    .pane-sub {
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .pane-scroll {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      min-height: 0;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .thin-scroll::-webkit-scrollbar {
      width: 5px;
    }

    .thin-scroll::-webkit-scrollbar-thumb {
      background: color-mix(in srgb, var(--m3-on-surface-variant) 32%, transparent);
      border-radius: var(--m3-radius-full);
    }

    .media-list-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 7px 9px;
      border-radius: var(--m3-radius-lg);
      border: 1px solid transparent;
      background: transparent;
      color: var(--mp-on-bg, var(--m3-on-surface));
      transition: background var(--m3-effects-fast), border-color var(--m3-effects-fast);
      content-visibility: auto;
      contain-intrinsic-size: 58px;
    }

    .media-list-row:hover {
      background: var(--mp-surface-high, var(--m3-surface-high));
    }

    .media-list-row.active {
      background: var(--mp-primary-container, var(--m3-primary-container));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 40%, transparent);
    }

    .media-row-main {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 0;
      background: transparent;
      border: none;
      color: inherit;
      font-family: inherit;
      text-align: left;
      padding: 0;
      cursor: pointer;
    }

    .row-thumb {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      overflow: hidden;
      flex-shrink: 0;
      background: var(--mp-surface-high, var(--m3-surface-high));
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .row-thumb.round {
      border-radius: var(--m3-radius-full);
    }

    .row-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .row-meta {
      min-width: 0;
      flex: 1;
    }

    .row-title {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--mp-on-bg, var(--m3-on-surface));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .row-sub {
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 1px;
    }

    .browse-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .browse-card {
      display: flex;
      flex-direction: column;
      border-radius: var(--m3-radius-lg);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface, var(--m3-surface-low));
      overflow: hidden;
      text-align: left;
      padding: 0;
      cursor: pointer;
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      transition: transform var(--m3-spatial-fast), border-color var(--m3-effects-fast);
    }

    .browse-card:active {
      transform: scale(0.97);
    }

    .browse-art {
      aspect-ratio: 16 / 10;
      width: 100%;
      background: var(--mp-surface-high, var(--m3-surface-high));
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .browse-art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .browse-text {
      padding: 8px 10px;
    }

    .search-controls {
      padding: 12px;
      border-bottom: 1px solid var(--mp-outline, var(--m3-outline-variant));
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex-shrink: 0;
    }

    .search-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .search-box {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 0 12px;
      height: 38px;
      border-radius: var(--m3-radius-full);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      min-width: 0;
    }

    .search-box ha-icon {
      --mdc-icon-size: 18px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      flex-shrink: 0;
    }

    .search-input {
      flex: 1;
      min-width: 0;
      background: transparent;
      border: none;
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      font-size: 13px;
      outline: none;
    }

    .m3-select {
      height: 36px;
      padding: 0 10px;
      border-radius: var(--m3-radius-md);
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-bg, var(--m3-on-surface));
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .empty-state {
      text-align: center;
      padding: 28px 16px;
      font-size: 13px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    /* MiniPlayer Bar inside 1-Col Hub */
    .mini-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-bottom: 1px solid color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 60%, transparent);
    }

    /* Surface Rows & M3 Switch (Exact match to passable-controls-card.js) */
    .surface-row {
      background: var(--mp-surface, var(--m3-surface-low));
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      border-radius: var(--m3-radius-lg);
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-width: 0;
      transition: background var(--m3-effects-fast), border-color var(--m3-effects-fast);
    }

    .surface-row.active {
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 13%, var(--mp-surface, var(--m3-surface-low)));
      border-color: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 45%, transparent);
    }

    .surface-row.clickable {
      cursor: pointer;
    }

    .row-leading {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex: 1;
    }

    .row-icon {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 15%, transparent);
      color: var(--mp-accent, var(--m3-primary));
      --mdc-icon-size: 18px;
    }

    .m3-switch {
      position: relative;
      width: 44px;
      height: 26px;
      border-radius: var(--m3-radius-full);
      background: var(--mp-surface-highest, var(--m3-surface-highest));
      border: 1.5px solid var(--mp-outline, var(--m3-outline-variant));
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: background-color var(--m3-effects-fast), border-color var(--m3-effects-fast);
    }

    .m3-switch::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 17px;
      height: 17px;
      border-radius: 50%;
      background: var(--mp-on-muted, var(--m3-on-surface-variant));
      transition: transform var(--m3-spatial-fast), background-color var(--m3-effects-fast);
    }

    .m3-switch.on {
      background: var(--mp-accent, var(--m3-primary));
      border-color: var(--mp-accent, var(--m3-primary));
    }

    .m3-switch.on::after {
      transform: translateX(18px);
      background: var(--mp-bg, var(--m3-on-primary));
    }

    /* Compact & TV Card Layouts */
    .compact-wrap {
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .compact-wrap.off {
      opacity: 0.72;
    }

    .compact-top {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .compact-art {
      position: relative;
      width: 76px;
      height: 76px;
      border-radius: 16px;
      overflow: hidden;
      flex-shrink: 0;
      border: 1px solid color-mix(in srgb, var(--mp-outline, var(--m3-outline-variant)) 60%, transparent);
      background: var(--mp-surface-high, var(--m3-surface-high));
      padding: 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      --mdc-icon-size: 32px;
    }

    .compact-art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .compact-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .compact-header-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 6px;
    }

    .compact-controls-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
    }

    .compact-transport {
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .compact-play-btn {
      width: 36px;
      height: 36px;
      border-radius: var(--m3-radius-full);
      border: none;
      background: var(--mp-accent, var(--m3-primary));
      color: var(--mp-bg, var(--m3-on-primary));
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      --mdc-icon-size: 20px;
      transition: border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast);
    }

    .compact-play-btn.playing {
      border-radius: 12px;
    }

    .compact-drawer {
      padding-top: 10px;
      border-top: 1px solid var(--mp-outline, var(--m3-outline-variant));
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 320px;
      overflow-y: auto;
    }

    .mini-strip {
      padding: 8px 12px;
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    /* Section Label */
    .section-label {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
    }

    .settings-group {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .action-pill {
      position: relative;
      overflow: hidden;
      border: 1px solid var(--mp-outline, var(--m3-outline-variant));
      background: var(--mp-surface-high, var(--m3-surface-high));
      color: var(--mp-on-bg, var(--m3-on-surface));
      border-radius: var(--m3-radius-full);
      padding: 7px 14px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      cursor: pointer;
      white-space: nowrap;
      transition: transform var(--m3-spatial-fast), background var(--m3-effects-fast);
    }

    .action-pill.primary {
      background: var(--mp-accent, var(--m3-primary));
      color: var(--mp-bg, var(--m3-on-primary));
      border-color: transparent;
    }

    .action-pill.danger {
      background: color-mix(in srgb, var(--m3-danger) 18%, transparent);
      color: var(--m3-danger);
      border-color: color-mix(in srgb, var(--m3-danger) 40%, transparent);
    }

    .action-pill ha-icon {
      --mdc-icon-size: 16px;
    }

    .action-pill:active {
      transform: scale(0.95);
    }

    /* M3 Expressive Dialog & Bottom Sheet (Exact match to passable-room-card.js) */
    @keyframes ha-popup-backdrop-fade-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes ha-popup-dialog-in {
      from { opacity: 0; transform: scale(0.94) translateY(10px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes ha-popup-sheet-in {
      from { opacity: 0; transform: translateY(100%); }
      to { opacity: 1; transform: translateY(0); }
    }

    .popup-overlay {
      position: fixed;
      inset: 0;
      background-color: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
      backdrop-filter: var(--ha-dialog-scrim-backdrop-filter, none);
      -webkit-backdrop-filter: var(--ha-dialog-scrim-backdrop-filter, none);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 9999;
      overscroll-behavior: contain;
      animation: ha-popup-backdrop-fade-in var(--m3-effects-default) forwards;
    }

    .popup-overlay.sub-sheet {
      z-index: 10000;
    }

    .popup-overlay.scoped {
      position: absolute;
      align-items: flex-end;
      padding: 0;
      z-index: 50;
    }

    .popup-content {
      background-color: var(--ha-dialog-surface-background, var(--mp-surface-high, var(--m3-surface-high)));
      color: var(--mp-on-bg, var(--m3-on-surface));
      border-radius: var(--ha-dialog-border-radius, var(--m3-radius-card));
      width: 100%;
      max-width: 520px;
      max-height: 88vh;
      max-height: min(88dvh, 92%);
      padding: 14px 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: var(--md-sys-elevation-level3, 0 16px 40px rgba(0, 0, 0, 0.35));
      overflow: hidden;
      animation: ha-popup-dialog-in var(--m3-spatial-default) forwards;
    }

    .popup-overlay.scoped .popup-content {
      max-width: 100%;
      max-height: 86%;
      border-radius: 28px 28px 0 0;
      animation: ha-popup-sheet-in var(--m3-spatial-default) forwards;
    }

    .drag-handle {
      display: none;
      width: 36px;
      height: 4px;
      border-radius: 2px;
      background: color-mix(in srgb, var(--m3-on-surface-variant) 40%, transparent);
      margin: 0 auto 2px;
      flex-shrink: 0;
      touch-action: none;
    }

    .popup-overlay.scoped .drag-handle {
      display: block;
    }

    .popup-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--mp-outline, var(--m3-outline-variant));
      flex-shrink: 0;
      touch-action: none;
    }

    .close-button {
      position: relative;
      overflow: hidden;
      background: transparent;
      border: none;
      width: 40px;
      height: 40px;
      padding: 0;
      border-radius: var(--m3-radius-full);
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: border-radius var(--m3-spatial-fast), transform var(--m3-spatial-fast), background var(--m3-effects-fast);
    }

    .close-button:hover {
      background: var(--m3-state-hover);
      color: var(--mp-on-bg, var(--m3-on-surface));
    }

    .close-button:active {
      border-radius: var(--m3-radius-md);
      transform: scale(0.92);
    }

    .close-button ha-icon {
      --mdc-icon-size: 20px;
    }

    .popup-badge-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--m3-radius-md);
      background: color-mix(in srgb, var(--mp-accent, var(--m3-primary)) 16%, transparent);
      color: var(--mp-accent, var(--m3-primary));
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      --mdc-icon-size: 20px;
    }

    .popup-title-stack {
      min-width: 0;
      flex: 1;
    }

    .popup-title-stack h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .popup-header-sub {
      font-size: 12px;
      color: var(--mp-on-muted, var(--m3-on-surface-variant));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .popup-body {
      overflow-y: auto;
      overflow-x: hidden;
      display: flex;
      flex-direction: column;
      gap: 14px;
      min-height: 0;
      padding-right: 2px;
      overscroll-behavior: contain;
    }

    /* Toast Snackbar */
    .toast {
      position: fixed;
      bottom: max(18px, env(safe-area-inset-bottom, 18px));
      left: 50%;
      transform: translateX(-50%) translateY(14px);
      background: var(--md-sys-color-inverse-surface, var(--m3-on-surface));
      color: var(--md-sys-color-inverse-on-surface, var(--m3-surface));
      padding: 10px 16px;
      border-radius: var(--m3-radius-full);
      font-size: 13px;
      font-weight: 600;
      pointer-events: none;
      opacity: 0;
      z-index: 10005;
      max-width: calc(100vw - 32px);
      box-shadow: var(--md-sys-elevation-level3, 0 8px 24px rgba(0, 0, 0, 0.28));
      transition: opacity var(--m3-effects-default), transform var(--m3-spatial-fast);
    }

    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    @media (max-width: 768px) {
      .popup-overlay {
        align-items: flex-end;
        padding: 0;
      }
      .popup-content {
        max-width: 100%;
        border-radius: 28px 28px 0 0;
        animation: ha-popup-sheet-in var(--m3-spatial-default) forwards;
      }
      .popup-overlay:not(.scoped) .popup-content {
        padding-bottom: max(18px, env(safe-area-inset-bottom, 18px));
      }
      .drag-handle {
        display: block;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `}function ce(i){if(!Number.isFinite(i)||i<0)return"0:00";let r=Math.floor(i),t=Math.floor(r/3600),c=Math.floor(r%3600/60),u=r%60;return t>0?`${t}:${String(c).padStart(2,"0")}:${String(u).padStart(2,"0")}`:`${c}:${String(u).padStart(2,"0")}`}function Ze(i){let{LitElement:r,html:t,css:c}=i;return class extends r{static get properties(){return{hass:{type:Object},config:{type:Object},_activeEntityId:{state:!0},_isDesktop:{state:!0},_hubTab:{state:!0},_mobileTab:{state:!0},_compactDrawer:{state:!0},_mixerOpen:{state:!0},_linkVolumes:{state:!0},_roomSwitcherOpen:{state:!0},_transferOpen:{state:!0},_settingsOpen:{state:!0},_discoverOpen:{state:!0},_discoverTab:{state:!0},_popupOpen:{state:!0},_artworkPalette:{state:!0},_busyPeers:{state:!0},_dragValues:{state:!0},_optStates:{state:!0},_nowTick:{state:!0},_queueItems:{state:!0},_queueLoading:{state:!0},_queueError:{state:!0},_armedClear:{state:!0},_maQueueInfo:{state:!0},_searchQuery:{state:!0},_searchSource:{state:!0},_searchFilter:{state:!0},_enqueueMode:{state:!0},_searchResults:{state:!0},_recFolders:{state:!0},_searchLoading:{state:!0},_browseHistory:{state:!0},_browseItems:{state:!0},_browseLoading:{state:!0},_similarTracks:{state:!0},_similarArtists:{state:!0},_discoverLoading:{state:!0},_discoverError:{state:!0},_toastMessage:{state:!0},_toastVisible:{state:!0}}}static get styles(){return Xe(c)}static getConfigElement(){return document.createElement("passable-media-player-card-editor")}static getStubConfig(e){return{type:"custom:passable-media-player-card",layout:"compact",entity_id:(e?.states?Object.keys(e.states).filter(n=>n.startsWith("media_player.")):[])[0]||"",use_art_colors:!0}}constructor(){super(),this._activeEntityId="",this._isDesktop=!1,this._hubTab="queue",this._mobileTab="now",this._compactDrawer="",this._mixerOpen=!1,this._linkVolumes=!0,this._roomSwitcherOpen=!1,this._transferOpen=!1,this._settingsOpen=!1,this._discoverOpen=!1,this._discoverTab="tracks",this._popupOpen=!1,this._artworkPalette=null,this._busyPeers={},this._dragValues={},this._optStates={},this._nowTick=0,this._queueItems=[],this._queueLoading=!1,this._queueError="",this._armedClear=!1,this._maQueueInfo=null,this._searchQuery="",this._searchSource="favorites",this._searchFilter="all",this._enqueueMode="play",this._searchResults=[],this._recFolders=[],this._searchLoading=!1,this._browseHistory=[],this._browseItems=[],this._browseLoading=!1,this._similarTracks=[],this._similarArtists=[],this._discoverLoading=!1,this._discoverError="",this._toastMessage="",this._toastVisible=!1,this._lastInteractionTs=0,this._lastArtKey="",this._lastQueueKey="",this._lastSearchKey="",this._lastBrowseKey="",this._searchTimer=null,this._toastTimer=null,this._clearArmTimer=null,this._tickTimer=null,this._resizeObserver=null,this._onKeyDown=e=>{e.key==="Escape"&&(this._settingsOpen?(e.stopPropagation(),this._settingsOpen=!1):this._discoverOpen?(e.stopPropagation(),this._discoverOpen=!1):this._transferOpen?(e.stopPropagation(),this._transferOpen=!1):this._roomSwitcherOpen?(e.stopPropagation(),this._roomSwitcherOpen=!1):this._popupOpen&&(e.stopPropagation(),this._popupOpen=!1))}}setConfig(e){if(!e)throw new Error("Invalid Passable Media Player Card configuration.");let a=B(e);if(a.length===0)throw new Error("You need to define an entity_id or media_players list.");this.config={use_art_colors:!0,mode:"card",...e};let n=String(e.options?.default_tab||"queue");n==="search"||n==="browse"||n==="queue"||n==="rooms"?this._hubTab=n:n==="media-browser"?this._hubTab="browse":n==="speaker-grouping"?this._hubTab="rooms":this._hubTab="queue",(!this._activeEntityId||!a.some(s=>s.entity_id===this._activeEntityId))&&(this._activeEntityId=a[0].entity_id)}_getLayout(){return this.config?be(this.config):"compact"}getCardSize(){let e=this._getLayout();return e==="hub"?8:e==="mini"?1:2}getGridOptions(){let e=this._getLayout();return e==="hub"?{columns:12,min_columns:6,rows:"auto",min_rows:4}:e==="mini"?{columns:6,min_columns:3,rows:"auto",min_rows:1}:{columns:12,min_columns:6,rows:"auto",min_rows:2}}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeyDown),this._setupResizeObserver(),this._syncProgressTicker()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeyDown),this._resizeObserver?.disconnect(),this._resizeObserver=null,this._tickTimer!==null&&(clearInterval(this._tickTimer),this._tickTimer=null),this._searchTimer!==null&&clearTimeout(this._searchTimer),this._toastTimer!==null&&clearTimeout(this._toastTimer),this._clearArmTimer!==null&&clearTimeout(this._clearArmTimer)}_setupResizeObserver(){typeof ResizeObserver>"u"||this._resizeObserver||(this._resizeObserver=new ResizeObserver(e=>{let a=e[0]?.contentRect?.width??0;if(a>0){let n=a>760;n!==this._isDesktop&&(this._isDesktop=n)}}),this._resizeObserver.observe(this))}_syncProgressTicker(){let e=this._getActiveModel(),a=!!(e?.isPlaying&&e.duration>0);a&&this._tickTimer===null?this._tickTimer=window.setInterval(()=>{this._nowTick=Date.now()},1e3):!a&&this._tickTimer!==null&&(clearInterval(this._tickTimer),this._tickTimer=null)}updated(e){if(!this.config||!this.hass)return;if(e.has("hass")||e.has("config")){let n=B(this.config);if(n.length>1&&!this.config.disable_player_focus_switching&&!(Date.now()-this._lastInteractionTs<12e4)){let l=we(this.hass,n,this.config,this._activeEntityId);l&&l!==this._activeEntityId&&(this._activeEntityId=l)}if(Object.keys(this._optStates).length>0&&this.hass.states){let s={...this._optStates},l=!1;for(let[o,d]of Object.entries(s))this.hass.states[o]?.state===d&&(delete s[o],l=!0);l&&(this._optStates=s)}}let a=this._getActiveModel();this._syncProgressTicker(),this._syncArtworkPalette(a),this._syncActiveDataLoads(a),this._bindPopupDragListeners()}_closePopupKind(e){e==="roomSwitcher"?this._roomSwitcherOpen=!1:e==="transfer"?this._transferOpen=!1:e==="settings"?this._settingsOpen=!1:e==="discover"?this._discoverOpen=!1:e==="full"&&(this._popupOpen=!1)}_bindPopupDragListeners(){let e=this.shadowRoot?.querySelectorAll(".popup-overlay");!e||e.length===0||e.forEach(a=>{if(a.__mpDragBound)return;a.__mpDragBound=!0;let n=a.dataset.popupKind||"",s=a.querySelector(".popup-content"),l=null,o=null,d=0,p=0,h=!1,f=!1,v=null;if(!s){a.addEventListener("touchstart",g=>g.stopPropagation(),{passive:!0}),a.addEventListener("touchmove",g=>g.stopPropagation(),{passive:!0}),a.addEventListener("touchend",g=>g.stopPropagation(),{passive:!0}),a.addEventListener("touchcancel",g=>g.stopPropagation(),{passive:!0});return}let m=g=>{let _=g.composedPath?g.composedPath():[];for(let k of _){if(k===s)break;if(!(k instanceof HTMLElement))continue;let y=k.tagName;if(y==="INPUT"||y==="SELECT"||y==="TEXTAREA"||y==="A"||k.classList?.contains("close-button")||k.classList?.contains("dimmer-range")||k.classList?.contains("slider-track")||k.getAttribute("role")==="slider")return!0}return!1},w=g=>{let _=g.composedPath?g.composedPath():[];for(let y of _){if(y===s)break;if(y instanceof HTMLElement&&(y.classList?.contains("drag-handle")||y.classList?.contains("popup-header")))return!0}let k=g.touches[0];if(k){let y=s.getBoundingClientRect().top;if(k.clientY-y<=44)return!0}return!1},b=g=>{let _=g.composedPath?g.composedPath():[];for(let y of _){if(y===s)break;if(y instanceof HTMLElement){let P=y.scrollTop;if(typeof P=="number"&&P>1)return!1}}let k=s.querySelector(".popup-body");return!(k&&k.scrollTop>1)},x=g=>{if(g.stopPropagation(),l===null)return;let _=p,k=Math.max(1,Date.now()-d),y=_/k,P=f;l=null,o=null,p=0,h=!1,f=!1,P&&(v!==null&&(clearTimeout(v),v=null),_>80||y>.45?(s.style.transition="transform 180ms cubic-bezier(0.32, 0, 0.67, 0)",s.style.transform="translateY(100%)",a.style.transition="opacity 180ms ease-out",a.style.opacity="0",window.setTimeout(()=>{a.isConnected&&this._closePopupKind(n)},175)):(s.style.transition="transform 240ms cubic-bezier(0.32, 1.15, 0.3, 1)",s.style.transform="translateY(0px)",a.style.transition="opacity 200ms ease-out",a.style.opacity="1",v=window.setTimeout(()=>{s.style.transition="",a.style.transition="",v=null},250)))};a.addEventListener("touchstart",g=>{if(g.stopPropagation(),g.touches.length!==1||!(g.composedPath?g.composedPath():[]).includes(s)||m(g))return;let k=w(g);!k&&!b(g)||(v!==null&&(clearTimeout(v),v=null),l=g.touches[0].clientY,o=g.touches[0].clientX,d=Date.now(),p=0,h=k,f=!1)},{passive:!0}),a.addEventListener("touchmove",g=>{if(g.stopPropagation(),l===null||o===null||g.touches.length!==1)return;let _=g.touches[0].clientY-l,k=g.touches[0].clientX-o;if(!f){if(_<0){l=null;return}let P=h?6:12,E=h?1:1.3;if(_>P&&_>Math.abs(k)*E){if(!h&&!b(g)){l=null;return}f=!0,s.style.animation="none",a.style.animation="none"}else if(Math.abs(k)>16){l=null;return}else return}g.cancelable&&g.preventDefault();let y=Math.max(0,_);p=y,s.style.transition="none",s.style.transform=`translateY(${y}px)`,a.style.transition="none",a.style.opacity=String(Math.max(.15,1-y/420))},{passive:!1}),a.addEventListener("touchend",x,{passive:!0}),a.addEventListener("touchcancel",x,{passive:!0})})}_getActiveModel(){if(!this.config)return null;let e=B(this.config);if(e.length===0)return null;let a=e.find(n=>n.entity_id===this._activeEntityId)||e[0];return D(this.hass,a)}_syncArtworkPalette(e){let a=this.config?.use_art_colors!==!1,n=this.hass?.themes?.darkMode!==!1,s=a&&e?.artworkUrl?e.artworkUrl:"",l=`${n?"d":"l"}:${s}`;if(l!==this._lastArtKey){if(this._lastArtKey=l,!s){this._artworkPalette=null;return}pe(s,n,o=>{this._lastArtKey===l&&(this._artworkPalette=o)},o=>this.hass&&O(this.hass)?Pe(this.hass,o):Promise.resolve(null))}}_syncActiveDataLoads(e){if(!e||!this.hass)return;let a=this._getLayout();if((a==="hub"&&(this._isDesktop&&this._hubTab==="queue"||!this._isDesktop&&this._mobileTab==="queue")||a==="compact"&&this._compactDrawer==="queue")&&e.isMass&&e.maEntityId&&$(this.hass,"get_queue_items")){let o=`${e.maEntityId}|${e.rawTitle}|${e.maState?.attributes?.media_content_id||""}`;o!==this._lastQueueKey&&(this._lastQueueKey=o,this._loadQueue(e,!1))}if((a==="hub"&&(this._isDesktop&&this._hubTab==="search"||!this._isDesktop&&this._mobileTab==="search")||a==="compact"&&this._compactDrawer==="search")&&e.isMass&&e.maEntityId){let o=`${e.maEntityId}|${this._searchSource}|${this._searchFilter}|${this._searchQuery.trim()}`;o!==this._lastSearchKey&&(this._lastSearchKey=o,this._loadSearch(e))}if((a==="hub"&&(this._isDesktop&&this._hubTab==="browse"||!this._isDesktop&&this._mobileTab==="browse")||a==="compact"&&this._compactDrawer==="browse")&&e.browserEntityId){let o=this._browseHistory[this._browseHistory.length-1],d=`${e.browserEntityId}|${o?.media_content_type||""}|${o?.media_content_id||""}`;d!==this._lastBrowseKey&&(this._lastBrowseKey=d,this._loadBrowse(e,o||null))}}async _loadQueue(e,a){if(!(!this.hass||!e.maEntityId)){this._queueLoading=!0,this._queueError="";try{this._queueItems=await Ie(this.hass,e.maEntityId,e.rawTitle,e.rawArtist,a)}catch(n){this._queueError=n instanceof Error?n.message:"Failed to load queue"}finally{this._queueLoading=!1}}}async _loadSearch(e){if(!(!this.hass||!e.maEntityId)){this._searchLoading=!0;try{let a=this._searchQuery.trim();a?this._searchResults=await Oe(this.hass,e.maEntityId,a,this._searchFilter):this._searchSource==="for-you"?this._recFolders=await ze(this.hass,e.maEntityId):this._searchResults=await qe(this.hass,e.maEntityId,this._searchFilter)}catch{this._searchResults=[]}finally{this._searchLoading=!1}}}async _loadBrowse(e,a){if(!(!this.hass||!e.browserEntityId)){this._browseLoading=!0;try{let n=await Ge(this.hass,e.browserEntityId,a?.media_content_type,a?.media_content_id);this._browseItems=Array.isArray(n?.children)?n.children:[]}catch{this._browseItems=[]}finally{this._browseLoading=!1}}}async _openSettings(e){this._settingsOpen=!0,this.hass&&e.isMass&&e.maEntityId?this._maQueueInfo=await ee(this.hass,e.maEntityId,!0):this._maQueueInfo=null}async _openDiscover(e){if(this._discoverOpen=!0,this._discoverError="",!(!this.hass||!e.maEntityId)){this._discoverLoading=!0;try{if(this._discoverTab==="tracks"){let a=await Ne(this.hass,e.maEntityId,e.rawTitle,e.rawArtist,e.isMaTrackSynced);if(!a){this._similarTracks=[];return}let n=await Qe(this.hass,e.maEntityId,a);this._similarTracks=De(n,{trackUri:a,title:e.rawTitle,artist:e.rawArtist})}else{let a=await Fe(this.hass,e.maEntityId,e.rawArtist);this._similarArtists=a?await Be(this.hass,e.maEntityId,a):[]}}catch(a){this._discoverError=a instanceof Error?a.message:"Could not load similar music"}finally{this._discoverLoading=!1}}}_markInteraction(){this._lastInteractionTs=Date.now()}_showToast(e){this._toastMessage=e,this._toastVisible=!0,this._toastTimer!==null&&clearTimeout(this._toastTimer),this._toastTimer=window.setTimeout(()=>{this._toastVisible=!1},2400)}_openMoreInfo(e,a){a?.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}async _togglePlayPause(e,a){if(a?.stopPropagation(),this._markInteraction(),!this.hass)return;let n=(e.supportedFeatures&I.PAUSE)!==0,s=(e.supportedFeatures&I.STOP)!==0;n?await this.hass.callService("media_player","media_play_pause",{entity_id:e.entityId}):e.isPlaying?await this.hass.callService("media_player",s?"media_stop":"media_pause",{entity_id:e.entityId}):await this.hass.callService("media_player","media_play",{entity_id:e.entityId})}async _togglePower(e,a){a?.stopPropagation(),this._markInteraction(),this.hass&&await this.hass.callService("media_player","toggle",{entity_id:e.entityId})}async _toggleFavorite(e,a){if(a?.stopPropagation(),!this.hass)return;let n=this._isCurrentTrackFavorited(e),s=String(e.maState?.attributes?.media_content_id||""),l=n&&e.isMass&&e.maEntityId&&e.isMaTrackSynced&&$(this.hass,"unfavorite_current_item")&&s.startsWith("library://");try{l&&e.maEntityId?(await He(this.hass,e.maEntityId),this._showToast("Removed from favorites")):e.favoriteButtonId&&(await this.hass.callService("button","press",{entity_id:e.favoriteButtonId}),this._showToast("Added to favorites"))}catch(o){this._showToast(o instanceof Error?o.message:"Favorite action failed")}}_isCurrentTrackFavorited(e){let a=this._queueItems.find(n=>n.isPlaying);return typeof a?.favorite=="boolean"?a.favorite:!1}async _togglePeerLink(e,a,n){if(n?.stopPropagation(),this._markInteraction(),!(!this.hass||a.isSelf)){this._busyPeers={...this._busyPeers,[a.entityId]:!0};try{await le(this.hass,e.groupCoordinatorId,a.entityId,a.isGrouped),this._showToast(a.isGrouped?`Unlinked ${a.name}`:`Linked ${a.name}`)}catch{this._showToast(`Failed to update ${a.name}`)}finally{let s={...this._busyPeers};delete s[a.entityId],this._busyPeers=s}}}async _toggleGroupAll(e,a){if(!this.hass)return;this._markInteraction();let n=a.filter(l=>!l.isSelf).map(l=>l.entityId);if(n.length===0)return;let s=a.every(l=>l.isGrouped);try{s?(await We(this.hass,e.groupCoordinatorId,n),this._mixerOpen=!1,this._showToast(`Unlinked all from ${e.name}`)):(await Ke(this.hass,e.groupCoordinatorId,n),this._showToast(`Linked all ${a.length} speakers`))}catch{this._showToast("Could not update speaker group")}}_commitVolume(e,a,n){this.hass&&(this._markInteraction(),Ye(this.hass,e,a,n))}_stepVolume(e,a,n,s){let l=Math.max(0,Math.min(100,a+n));this.config?.options?.use_volume_up_down_for_step_buttons&&this.hass?this.hass.callService("media_player",n>0?"volume_up":"volume_down",{entity_id:e}):this._commitVolume(e,l,s)}_onSeekClick(e,a){if(!this.hass||e.duration<=0)return;let s=a.currentTarget.getBoundingClientRect();if(s.width<=0)return;let l=Math.max(0,Math.min(1,(a.clientX-s.left)/s.width)),o=Math.round(l*e.duration);this.hass.callService("media_player","media_seek",{entity_id:e.queueEntityId,seek_position:o})}async _handleClearQueue(e){if(!(!this.hass||!e.maEntityId)){if(!this._armedClear){this._armedClear=!0,this._clearArmTimer!==null&&clearTimeout(this._clearArmTimer),this._clearArmTimer=window.setTimeout(()=>{this._armedClear=!1},4e3);return}this._armedClear=!1,this._clearArmTimer!==null&&clearTimeout(this._clearArmTimer);try{await Le(this.hass,e.maEntityId),this._showToast("Queue cleared"),$e(),this._loadQueue(e,!0)}catch{this._showToast("Failed to clear queue")}}}async _startRadio(e,a){if(!this.hass)return;let n=String(e.maState?.attributes?.media_content_id||""),s=a==="track"?e.isMaTrackSynced&&n?n:e.rawTitle:a==="artist"?e.rawArtist:e.rawAlbum;if(s)try{await oe(this.hass,e.entityId,e.maEntityId,s,a),this._discoverOpen=!1,this._showToast(`Started ${a} radio: ${s}`)}catch(l){this._showToast(l instanceof Error?l.message:"Radio Mix failed")}}_renderProgressBar(e){if(e.duration<=0)return t``;let a=_e(e),n=Math.max(0,Math.min(100,a/e.duration*100)),s=`mp-w-${e.entityId.replace(/[^a-zA-Z0-9]/g,"")}`;return t`
        <div class="mp-progress-wrap">
          <div
            class="progress-hit-area"
            role="slider"
            aria-label="Seek Position"
            aria-valuemin="0"
            aria-valuemax="${Math.round(e.duration)}"
            aria-valuenow="${Math.round(a)}"
            @click=${l=>this._onSeekClick(e,l)}
          >
            <div class="progress-root">
              <div class="inactive-track" style="width:calc(${100-n}% - 4px);"></div>
              ${e.isPlaying?t`
                    <div class="active-wave-clip" style="width:${n}%;">
                      <svg class="active-wave-svg" aria-hidden="true">
                        <defs>
                          <pattern id="${s}" width="28" height="12" patternUnits="userSpaceOnUse">
                            <path
                              d="M -14 6 Q -7 11, 0 6 T 14 6 T 28 6 T 42 6"
                              fill="none"
                              stroke="var(--mp-accent, var(--m3-primary))"
                              stroke-width="2.5"
                              stroke-linecap="round"
                            ></path>
                          </pattern>
                        </defs>
                        <rect class="active-wave-rect" x="0" y="0" width="100%" height="12" fill="url(#${s})"></rect>
                      </svg>
                    </div>
                  `:t`<div class="active-straight" style="width:${n}%;"></div>`}
              <div class="progress-thumb" style="left:${n}%;"></div>
              <div class="progress-stop-dot"></div>
            </div>
          </div>
          <div class="progress-times">
            <span>${ce(a)}</span>
            <span>${ce(e.duration)}</span>
          </div>
        </div>
      `}_renderVolumeRow(e,a,n,s,l=t``){if(a===null)return t``;let o=`vol:${e}`,d=this._dragValues[o]!==void 0?this._dragValues[o]:a,p=n?0:d,h=!!this.config?.options?.show_volume_step_buttons;return t`
        <div class="mp-vol-row">
          <button
            type="button"
            class="icon-circle-btn sm muted"
            aria-label="Mute or Unmute"
            @click=${()=>this.hass?.callService("media_player","volume_mute",{entity_id:e,is_volume_muted:!n})}
          >
            <ha-ripple></ha-ripple>
            <ha-icon .icon=${n||p===0?"mdi:volume-off":"mdi:volume-high"}></ha-icon>
          </button>

          ${h?t`
                <button
                  type="button"
                  class="stepper-btn"
                  aria-label="Volume down"
                  @click=${()=>this._stepVolume(e,d,-5,s)}
                >−</button>
              `:t``}

          <div class="slider-track vol-track">
            <div class="slider-fill" style="width:${p}%;"></div>
            ${h?t``:t`<span class="vol-sign left">−</span><span class="vol-sign right">+</span>`}
            <input
              type="range"
              min="0"
              max="100"
              .value=${String(p)}
              class="dimmer-range"
              aria-label="Volume"
              @input=${f=>{this._dragValues={...this._dragValues,[o]:Number(f.target.value)}}}
              @change=${f=>{let v=Number(f.target.value),m={...this._dragValues};delete m[o],this._dragValues=m,this._commitVolume(e,v,s)}}
            />
          </div>

          ${h?t`
                <button
                  type="button"
                  class="stepper-btn"
                  aria-label="Volume up"
                  @click=${()=>this._stepVolume(e,d,5,s)}
                >+</button>
              `:t``}

          <span class="slider-val">${p}%</span>
          ${l}
        </div>
      `}_renderQuickLinkStrip(e,a){if(!e.supportsGrouping||a.length<=1)return t``;let n=a.filter(l=>l.isGrouped).length,s=n>=a.length;return t`
        <div class="quick-link-box">
          <div class="quick-link-head">
            <span class="quick-link-title">
              <ha-icon icon="mdi:link-variant"></ha-icon>
              Quick-Link Speakers ${n>1?t`<strong>(${n} linked)</strong>`:t``}
            </span>
            <button
              type="button"
              class="text-action-btn"
              @click=${()=>{this._toggleGroupAll(e,a)}}
            >
              ${s?"Unlink All":"Group All"}
            </button>
          </div>
          <div class="chip-strip">
            ${a.map(l=>{let o=!!this._busyPeers[l.entityId];return t`
                <button
                  type="button"
                  class="link-chip ${l.isGrouped?"selected":""} ${o?"busy":""}"
                  @click=${d=>{this._togglePeerLink(e,l,d)}}
                >
                  <ha-ripple></ha-ripple>
                  <ha-icon .icon=${l.isGrouped?"mdi:check":"mdi:plus"}></ha-icon>
                  <span>${l.shortName}${l.isGrouped&&!l.isSelf?` \xB7 ${l.volumePct}%`:""}</span>
                </button>
              `})}
          </div>
        </div>
      `}_renderGroupMixer(e,a){let n=a.filter(s=>s.isGrouped);return!this._mixerOpen||n.length<2?t``:t`
        <div class="mixer-panel">
          <div class="mixer-head">
            <span>Linked Speaker Volumes</span>
            <button
              type="button"
              class="link-chip ${this._linkVolumes?"selected":""}"
              @click=${()=>{this._linkVolumes=!this._linkVolumes,this._showToast(`Link volumes ${this._linkVolumes?"enabled":"disabled"}`)}}
            >
              <ha-icon icon="mdi:link-variant"></ha-icon>
              <span>Link: ${this._linkVolumes?"ON":"OFF"}</span>
            </button>
          </div>
          ${n.map(s=>{let l=`vol:${s.entityId}`,o=this._dragValues[l]!==void 0?this._dragValues[l]:s.volumePct,d=s.muted?0:o;return t`
              <div class="slider-row">
                <span class="slider-label">${s.shortName}</span>
                <div class="slider-track vol-track">
                  <div class="slider-fill" style="width:${d}%;"></div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    .value=${String(d)}
                    class="dimmer-range"
                    aria-label="${s.name} volume"
                    @input=${p=>{this._dragValues={...this._dragValues,[l]:Number(p.target.value)}}}
                    @change=${p=>{let h=Number(p.target.value),f={...this._dragValues};delete f[l],this._dragValues=f,this._commitVolume(s.entityId,h,!1)}}
                  />
                </div>
                <span class="slider-val">${d}%</span>
                ${s.isSelf?t``:t`
                      <button
                        type="button"
                        class="icon-circle-btn sm muted"
                        aria-label="Unlink ${s.name}"
                        @click=${p=>{this._togglePeerLink(e,s,p)}}
                      >
                        <ha-icon icon="mdi:close"></ha-icon>
                      </button>
                    `}
              </div>
            `})}
        </div>
      `}_renderNowPlayingPane(e,a,n,s){let l=a.filter(m=>m.isGrouped).length,o=l>1?l-1:0,d=this._isCurrentTrackFavorited(e),p=!!e.favoriteButtonId,h=!!(e.isMass&&e.maEntityId),f=e.repeat==="one"?"mdi:repeat-once":e.repeat==="all"?"mdi:repeat":"mdi:repeat-off",v=o>0?t`
              <button
                type="button"
                class="link-chip ${this._mixerOpen?"selected":""}"
                @click=${()=>{this._mixerOpen=!this._mixerOpen}}
              >
                <ha-icon icon="mdi:tune-vertical"></ha-icon>
                <span>Mix (${l})</span>
              </button>
            `:t``;return t`
        <div class="now-pane">
          ${this.config?.options?.hide_selected_player_header?t``:t`
                <div class="mp-top-bar">
                  ${s&&n.length>1?t`
                        <button
                          type="button"
                          class="room-focus-pill"
                          @click=${()=>{this._roomSwitcherOpen=!0}}
                        >
                          <ha-ripple></ha-ripple>
                          <ha-icon .icon=${e.icon}></ha-icon>
                          <span class="label">
                            ${e.name}${o>0?t` <span class="count-accent">+${o}</span>`:t``}
                          </span>
                          <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
                        </button>
                      `:t`
                        <div class="room-focus-pill" @click=${()=>this._openMoreInfo(e.entityId)}>
                          <ha-icon .icon=${e.icon}></ha-icon>
                          <span class="label">
                            ${e.name}${o>0?t` <span class="count-accent">+${o}</span>`:t``}
                          </span>
                        </div>
                      `}
                  <div class="top-actions">
                    ${h?t`
                          <button
                            type="button"
                            class="icon-circle-btn muted"
                            title="Radio & Similar Music"
                            aria-label="Radio and Similar Music"
                            @click=${()=>{this._openDiscover(e)}}
                          >
                            <ha-ripple></ha-ripple>
                            <ha-icon icon="mdi:radio-tower"></ha-icon>
                          </button>
                        `:t``}
                    ${h?t`
                          <button
                            type="button"
                            class="icon-circle-btn muted"
                            title="Transfer Queue"
                            aria-label="Transfer Queue"
                            @click=${()=>{this._transferOpen=!0}}
                          >
                            <ha-ripple></ha-ripple>
                            <ha-icon icon="mdi:transfer"></ha-icon>
                          </button>
                        `:t``}
                    <button
                      type="button"
                      class="icon-circle-btn muted"
                      title="Speaker & Queue Settings"
                      aria-label="Speaker and Queue Settings"
                      @click=${()=>{this._openSettings(e)}}
                    >
                      <ha-ripple></ha-ripple>
                      <ha-icon icon="mdi:tune"></ha-icon>
                    </button>
                    <button
                      type="button"
                      class="icon-circle-btn muted"
                      title="Power"
                      aria-label="Power"
                      @click=${m=>{this._togglePower(e,m)}}
                    >
                      <ha-ripple></ha-ripple>
                      <ha-icon icon="mdi:power"></ha-icon>
                    </button>
                  </div>
                </div>
              `}

          <div class="art-stage">
            <div class="mp-art-frame" @click=${()=>this._openMoreInfo(e.entityId)}>
              ${e.artworkUrl?t`<img class="mp-art-img" src="${e.artworkUrl}" alt="${e.title}" />`:t`<div class="mp-art-placeholder"><ha-icon .icon=${e.icon}></ha-icon></div>`}
            </div>
          </div>

          <div class="mp-meta-row">
            ${p?t`
                  <button
                    type="button"
                    class="icon-circle-btn ${d?"heart-on":"muted"}"
                    aria-label="Favorite"
                    @click=${m=>{this._toggleFavorite(e,m)}}
                  >
                    <ha-ripple></ha-ripple>
                    <ha-icon .icon=${d?"mdi:heart":"mdi:heart-outline"}></ha-icon>
                  </button>
                `:t`<div style="width:36px"></div>`}
            <div class="mp-meta-center">
              <div class="mp-title">${e.title}</div>
              <div class="mp-subtitle">${e.subtitle}</div>
            </div>
            ${h&&e.rawTitle?t`
                  <button
                    type="button"
                    class="icon-circle-btn muted"
                    aria-label="Discover similar"
                    @click=${()=>{this._openDiscover(e)}}
                  >
                    <ha-ripple></ha-ripple>
                    <ha-icon icon="mdi:creation"></ha-icon>
                  </button>
                `:t`<div style="width:36px"></div>`}
          </div>

          ${this._renderProgressBar(e)}

          <div class="mp-transport-row">
            <button
              type="button"
              class="icon-circle-btn ${e.shuffle?"accent":"muted"}"
              aria-label="Shuffle"
              @click=${()=>this.hass?.callService("media_player","shuffle_set",{entity_id:e.queueEntityId,shuffle:!e.shuffle})}
            >
              <ha-ripple></ha-ripple>
              <ha-icon .icon=${e.shuffle?"mdi:shuffle-variant":"mdi:shuffle-disabled"}></ha-icon>
            </button>

            <button
              type="button"
              class="icon-circle-btn lg"
              aria-label="Previous"
              @click=${()=>this.hass?.callService("media_player","media_previous_track",{entity_id:e.queueEntityId})}
            >
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:skip-previous"></ha-icon>
            </button>

            <button
              type="button"
              class="play-hero-btn ${e.isPlaying?"playing":""}"
              aria-label="Play or Pause"
              @click=${m=>{this._togglePlayPause(e,m)}}
            >
              <ha-ripple></ha-ripple>
              <ha-icon .icon=${e.isPlaying?"mdi:pause":"mdi:play"}></ha-icon>
            </button>

            <button
              type="button"
              class="icon-circle-btn lg"
              aria-label="Next"
              @click=${()=>this.hass?.callService("media_player","media_next_track",{entity_id:e.queueEntityId})}
            >
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:skip-next"></ha-icon>
            </button>

            <button
              type="button"
              class="icon-circle-btn ${e.repeat!=="off"?"accent":"muted"}"
              aria-label="Repeat"
              @click=${()=>{let m=e.repeat==="off"?"one":e.repeat==="one"?"all":"off";this.hass?.callService("media_player","repeat_set",{entity_id:e.queueEntityId,repeat:m})}}
            >
              <ha-ripple></ha-ripple>
              <ha-icon .icon=${f}></ha-icon>
            </button>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            ${this._renderVolumeRow(e.groupCoordinatorId,e.volumePct,e.muted,this._linkVolumes,v)}
            ${this._renderGroupMixer(e,a)}
            ${this._renderQuickLinkStrip(e,a)}
          </div>
        </div>
      `}_renderQueuePane(e){let a=!!(this.hass&&$(this.hass,"clear_queue_from_here")),n=!!(this.hass&&$(this.hass,"move_queue_item_next"));return t`
        <div class="pane-root">
          <div class="pane-header">
            <div>
              <div class="pane-title">Up Next</div>
              <div class="pane-sub">${this._queueItems.length} tracks</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;">
              <button
                type="button"
                class="icon-circle-btn sm muted"
                aria-label="Refresh Queue"
                @click=${()=>{this._loadQueue(e,!0)}}
              >
                <ha-icon icon="mdi:refresh"></ha-icon>
              </button>
              ${a&&this._queueItems.length>1?t`
                    <button
                      type="button"
                      class="action-pill"
                      @click=${async()=>{!this.hass||!e.maEntityId||(await Re(this.hass,e.maEntityId),this._showToast("Cleared upcoming queue"),this._loadQueue(e,!0))}}
                    >
                      Clear Up Next
                    </button>
                  `:t``}
              ${this._queueItems.length>0?t`
                    <button
                      type="button"
                      class="action-pill ${this._armedClear?"danger":""}"
                      @click=${()=>{this._handleClearQueue(e)}}
                    >
                      ${this._armedClear?"Tap Again":"Clear"}
                    </button>
                  `:t``}
            </div>
          </div>

          <div class="pane-scroll thin-scroll">
            ${this._queueLoading?t`<div class="empty-state">Loading queue...</div>`:this._queueError?t`<div class="empty-state">${this._queueError}</div>`:this._queueItems.length===0?t`<div class="empty-state">Queue is empty. Search or browse to add music.</div>`:this._queueItems.map(s=>t`
                        <div class="media-list-row ${s.isPlaying?"active":""}">
                          <button
                            type="button"
                            class="media-row-main"
                            @click=${async()=>{!this.hass||!e.maEntityId||(await Ae(this.hass,e.maEntityId,s.id),this._showToast(`Playing ${s.title}`))}}
                          >
                            <div class="row-thumb">
                              ${s.artworkUrl?t`<img src="${s.artworkUrl}" alt="" loading="lazy" />`:t`<ha-icon icon="mdi:music-note"></ha-icon>`}
                            </div>
                            <div class="row-meta">
                              <div class="row-title">${s.title}</div>
                              <div class="row-sub">
                                ${[s.artist,s.duration?ce(s.duration):""].filter(Boolean).join(" \xB7 ")}
                              </div>
                            </div>
                          </button>
                          ${s.isPlaying?t`<span class="mini-pill">Now</span>`:t`
                                <div style="display:flex;gap:2px;">
                                  ${n?t`
                                        <button
                                          type="button"
                                          class="icon-circle-btn sm muted"
                                          title="Play Next"
                                          aria-label="Play Next"
                                          @click=${async()=>{!this.hass||!e.maEntityId||(await Ce(this.hass,e.maEntityId,s.id),this._showToast(`Moved ${s.title} to Play Next`),this._loadQueue(e,!0))}}
                                        >
                                          <ha-icon icon="mdi:playlist-play"></ha-icon>
                                        </button>
                                      `:t``}
                                  <button
                                    type="button"
                                    class="icon-circle-btn sm muted"
                                    title="Remove"
                                    aria-label="Remove from Queue"
                                    @click=${async()=>{!this.hass||!e.maEntityId||(await Te(this.hass,e.maEntityId,s.id),this._loadQueue(e,!0))}}
                                  >
                                    <ha-icon icon="mdi:trash-can-outline"></ha-icon>
                                  </button>
                                </div>
                              `}
                        </div>
                      `)}
          </div>
        </div>
      `}_renderSearchPane(e){let a=[{id:"all",label:"All"},{id:"track",label:"Tracks"},{id:"playlist",label:"Playlists"},{id:"album",label:"Albums"},{id:"artist",label:"Artists"},{id:"radio",label:"Radio"}],n=!!(this.hass&&$(this.hass,"get_recommendations"));return t`
        <div class="pane-root">
          <div class="search-controls">
            <div class="search-row">
              <div class="search-box">
                <ha-icon icon="mdi:magnify"></ha-icon>
                <input
                  type="text"
                  class="search-input"
                  placeholder="Search Music Assistant..."
                  .value=${this._searchQuery}
                  @input=${s=>{let l=s.target.value;this._searchTimer!==null&&clearTimeout(this._searchTimer),this._searchTimer=window.setTimeout(()=>{this._searchQuery=l},450)}}
                />
                ${this._searchQuery?t`
                      <button
                        type="button"
                        class="icon-circle-btn sm muted"
                        aria-label="Clear search"
                        @click=${()=>{this._searchQuery=""}}
                      >
                        <ha-icon icon="mdi:close"></ha-icon>
                      </button>
                    `:t``}
              </div>
              <select
                class="m3-select"
                aria-label="Enqueue mode"
                .value=${this._enqueueMode}
                @change=${s=>{this._enqueueMode=s.target.value}}
              >
                <option value="play">Play Now</option>
                <option value="next">Play Next</option>
                <option value="add">Add Queue</option>
                <option value="replace">Replace</option>
              </select>
            </div>

            ${!this._searchQuery.trim()&&n?t`
                  <div class="popup-tabs cols-2">
                    <button
                      type="button"
                      class="popup-tab inline ${this._searchSource==="favorites"?"active-tab":""}"
                      @click=${()=>{this._searchSource="favorites"}}
                    >
                      <ha-icon icon="mdi:heart"></ha-icon>
                      <span>Favorites</span>
                    </button>
                    <button
                      type="button"
                      class="popup-tab inline ${this._searchSource==="for-you"?"active-tab":""}"
                      @click=${()=>{this._searchSource="for-you"}}
                    >
                      <ha-icon icon="mdi:auto-fix"></ha-icon>
                      <span>For You</span>
                    </button>
                  </div>
                `:t``}

            ${this._searchQuery.trim()||this._searchSource==="favorites"?t`
                  <div class="chip-strip">
                    ${a.map(s=>t`
                        <button
                          type="button"
                          class="link-chip ${this._searchFilter===s.id?"selected":""}"
                          @click=${()=>{this._searchFilter=s.id}}
                        >
                          ${s.label}
                        </button>
                      `)}
                  </div>
                `:t``}
          </div>

          <div class="pane-scroll thin-scroll">
            ${this._searchLoading?t`<div class="empty-state">Loading Music Assistant library...</div>`:!this._searchQuery.trim()&&this._searchSource==="for-you"?this._recFolders.length===0?t`<div class="empty-state">No recommendations available.</div>`:this._recFolders.map(s=>t`
                        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px;">
                          <div class="section-label">${s.name}</div>
                          <div class="browse-grid">
                            ${s.items.slice(0,8).map(l=>t`
                                <button
                                  type="button"
                                  class="browse-card"
                                  @click=${async()=>{!this.hass||!e.maEntityId||(await H(this.hass,e.maEntityId,l.uri,l.media_type,this._enqueueMode),this._showToast(`Queued ${l.name}`))}}
                                >
                                  <div class="browse-art">
                                    ${l.image?t`<img src="${l.image}" alt="" loading="lazy" />`:t`<ha-icon icon="mdi:music"></ha-icon>`}
                                  </div>
                                  <div class="browse-text">
                                    <div class="row-title">${l.name}</div>
                                    <div class="row-sub">${l.media_type}</div>
                                  </div>
                                </button>
                              `)}
                          </div>
                        </div>
                      `):this._searchResults.length===0?t`<div class="empty-state">No results found.</div>`:this._searchResults.map(s=>t`
                        <div class="media-list-row">
                          <button
                            type="button"
                            class="media-row-main"
                            @click=${async()=>{!this.hass||!e.maEntityId||(await H(this.hass,e.maEntityId,s.uri,s.media_type,this._enqueueMode),this._showToast(`${this._enqueueMode==="add"?"Added":"Playing"} ${s.name}`))}}
                          >
                            <div class="row-thumb ${s.media_type==="artist"?"round":""}">
                              ${s.image?t`<img src="${s.image}" alt="" loading="lazy" />`:t`<ha-icon icon="mdi:music"></ha-icon>`}
                            </div>
                            <div class="row-meta">
                              <div class="row-title">${s.name}</div>
                              <div class="row-sub">
                                ${[s.artist,s.media_type].filter(Boolean).join(" \xB7 ")}
                              </div>
                            </div>
                          </button>
                          <span class="mini-pill neutral">${s.media_type}</span>
                        </div>
                      `)}
          </div>
        </div>
      `}_renderBrowsePane(e){return e.browserEntityId?t`
        <div class="pane-root">
          <div class="pane-header" style="justify-content:flex-start;overflow-x:auto;">
            <button
              type="button"
              class="text-action-btn"
              @click=${()=>{this._browseHistory=[]}}
            >
              Library
            </button>
            ${this._browseHistory.map((a,n)=>t`
                <ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:16px;color:var(--mp-on-muted, var(--m3-on-surface-variant));"></ha-icon>
                <button
                  type="button"
                  class="text-action-btn"
                  @click=${()=>{this._browseHistory=this._browseHistory.slice(0,n+1)}}
                >
                  ${a.title}
                </button>
              `)}
          </div>
          <div class="pane-scroll thin-scroll">
            ${this._browseLoading?t`<div class="empty-state">Browsing media...</div>`:this._browseItems.length===0?t`<div class="empty-state">No media items found.</div>`:t`
                    <div class="browse-grid">
                      ${this._browseItems.map(a=>t`
                          <button
                            type="button"
                            class="browse-card"
                            @click=${async()=>{a.can_expand?this._browseHistory=[...this._browseHistory,a]:a.can_play&&this.hass&&e.browserEntityId&&(await this.hass.callService("media_player","play_media",{entity_id:e.browserEntityId,media_content_id:a.media_content_id,media_content_type:a.media_content_type}),this._showToast(`Playing ${a.title}`))}}
                          >
                            <div class="browse-art">
                              ${a.thumbnail?t`<img src="${a.thumbnail}" alt="" loading="lazy" />`:t`<ha-icon .icon=${a.can_expand?"mdi:folder-music":"mdi:music-note"}></ha-icon>`}
                            </div>
                            <div class="browse-text">
                              <div class="row-title">${a.title}</div>
                              <div class="row-sub">${a.can_expand?"Folder":a.media_class}</div>
                            </div>
                          </button>
                        `)}
                    </div>
                  `}
          </div>
        </div>
      `:t`<div class="empty-state">Media browser is unavailable for this player.</div>`}_renderRoomsPane(e,a,n){return t`
        <div class="pane-root">
          <div class="pane-header">
            <div>
              <div class="pane-title">All Rooms</div>
              <div class="pane-sub">Tap a room to focus · Tap Link on Sonos speakers</div>
            </div>
          </div>
          <div class="pane-scroll thin-scroll">
            ${n.map(s=>{let l=D(this.hass,s),o=l.entityId===e.entityId,d=a.find(p=>p.entityId===l.groupCoordinatorId);return t`
                <div class="surface-row ${o?"active":""}">
                  <button
                    type="button"
                    class="media-row-main"
                    @click=${()=>{this._markInteraction(),this._activeEntityId=l.entityId,this._mixerOpen=!1,this._showToast(`Focused on ${l.name}`)}}
                  >
                    <div class="row-thumb">
                      ${l.artworkUrl?t`<img src="${l.artworkUrl}" alt="" loading="lazy" />`:t`<ha-icon .icon=${l.icon}></ha-icon>`}
                    </div>
                    <div class="row-meta">
                      <div class="row-title">${l.name}</div>
                      <div class="row-sub">
                        ${l.isPlaying?l.title:l.state.charAt(0).toUpperCase()+l.state.slice(1)}
                      </div>
                    </div>
                  </button>
                  ${d&&!d.isSelf?t`
                        <button
                          type="button"
                          class="link-chip ${d.isGrouped?"selected":""}"
                          @click=${p=>{this._togglePeerLink(e,d,p)}}
                        >
                          <ha-icon .icon=${d.isGrouped?"mdi:check":"mdi:plus"}></ha-icon>
                          <span>${d.isGrouped?"Linked":"Link"}</span>
                        </button>
                      `:o?t`<span class="mini-pill">Active</span>`:t``}
                </div>
              `})}
          </div>
        </div>
      `}_renderCompactTv(e){return t`
        <div class="compact-wrap ${e.isOn?"":"off"}">
          <div class="compact-top">
            <div class="icon-well"><ha-icon icon="mdi:television"></ha-icon></div>
            <div class="row-meta">
              <div class="row-title">${e.name}</div>
              <div class="row-sub">
                ${e.isOn?[e.source||"On",e.rawTitle].filter(Boolean).join(" \xB7 "):"Off \xB7 Standby"}
              </div>
            </div>
            <button
              type="button"
              class="icon-circle-btn ${e.isOn?"active":"filled"}"
              aria-label="Toggle TV Power"
              @click=${a=>{this._togglePower(e,a)}}
            >
              <ha-ripple></ha-ripple>
              <ha-icon icon="mdi:power"></ha-icon>
            </button>
          </div>
          ${e.isOn&&e.sourceList.length>0?t`
                <div class="chip-strip">
                  ${e.sourceList.map(a=>t`
                      <button
                        type="button"
                        class="link-chip ${e.source===a?"selected":""}"
                        @click=${()=>this.hass?.callService("media_player","select_source",{entity_id:e.entityId,source:a})}
                      >
                        ${a}
                      </button>
                    `)}
                </div>
              `:t``}
          ${e.isOn?this._renderVolumeRow(e.entityId,e.volumePct,e.muted,!1):t``}
        </div>
      `}_renderCompactCard(e,a){if(this.config?.options?.hide_when_off&&!e.isOn)return t``;if(this.config?.options?.hide_when_group_child&&e.isGroupChild)return t``;if(e.isTv)return this._renderCompactTv(e);let n=a.filter(o=>o.isGrouped).length,s=n>1?n-1:0,l=!e.isOn||!!this.config?.options?.always_show_power_button;return t`
        <div class="compact-wrap ${e.isOn?"":"off"}">
          <div class="compact-top">
            <button
              type="button"
              class="compact-art"
              aria-label="Open player details"
              @click=${()=>{this.config?.tap_opens_popup?this._popupOpen=!0:this._openMoreInfo(e.entityId)}}
            >
              ${e.artworkUrl?t`<img src="${e.artworkUrl}" alt="${e.title}" />`:t`<ha-icon .icon=${e.icon}></ha-icon>`}
            </button>

            <div class="compact-info">
              <div class="compact-header-row">
                <div class="row-meta">
                  <div class="row-title">${e.title}</div>
                  <div class="row-sub">
                    ${e.name}${s>0?` +${s}`:""}${e.subtitle&&e.subtitle!==e.name?` \xB7 ${e.subtitle}`:""}
                  </div>
                </div>
                <div style="display:flex;gap:2px;flex-shrink:0;">
                  <button
                    type="button"
                    class="icon-circle-btn sm muted"
                    aria-label="Settings"
                    @click=${()=>{this._openSettings(e)}}
                  >
                    <ha-icon icon="mdi:tune"></ha-icon>
                  </button>
                  ${l?t`
                        <button
                          type="button"
                          class="icon-circle-btn sm muted"
                          aria-label="Power"
                          @click=${o=>{this._togglePower(e,o)}}
                        >
                          <ha-icon icon="mdi:power"></ha-icon>
                        </button>
                      `:t``}
                </div>
              </div>

              <div class="compact-controls-row">
                <div class="compact-transport">
                  <button
                    type="button"
                    class="icon-circle-btn sm"
                    aria-label="Previous"
                    @click=${()=>this.hass?.callService("media_player","media_previous_track",{entity_id:e.queueEntityId})}
                  >
                    <ha-icon icon="mdi:skip-previous"></ha-icon>
                  </button>
                  <button
                    type="button"
                    class="compact-play-btn ${e.isPlaying?"playing":""}"
                    aria-label="Play or Pause"
                    @click=${o=>{this._togglePlayPause(e,o)}}
                  >
                    <ha-icon .icon=${e.isPlaying?"mdi:pause":"mdi:play"}></ha-icon>
                  </button>
                  <button
                    type="button"
                    class="icon-circle-btn sm"
                    aria-label="Next"
                    @click=${()=>this.hass?.callService("media_player","media_next_track",{entity_id:e.queueEntityId})}
                  >
                    <ha-icon icon="mdi:skip-next"></ha-icon>
                  </button>
                </div>

                <div style="display:flex;align-items:center;gap:4px;">
                  ${a.length>1?t`
                        <button
                          type="button"
                          class="link-chip ${this._compactDrawer==="link"||s>0?"selected":""}"
                          @click=${()=>{this._compactDrawer=this._compactDrawer==="link"?"":"link"}}
                        >
                          <ha-icon icon="mdi:link-variant"></ha-icon>
                          <span>Link${s>0?` (+${s})`:""}</span>
                        </button>
                      `:t``}
                  ${e.isMass?t`
                        <button
                          type="button"
                          class="icon-circle-btn sm ${this._compactDrawer==="queue"?"active":"muted"}"
                          aria-label="Queue"
                          @click=${()=>{this._compactDrawer=this._compactDrawer==="queue"?"":"queue"}}
                        >
                          <ha-icon icon="mdi:playlist-music"></ha-icon>
                        </button>
                      `:t``}
                  ${e.browserEntityId?t`
                        <button
                          type="button"
                          class="icon-circle-btn sm ${this._compactDrawer==="browse"?"active":"muted"}"
                          aria-label="Browse Media"
                          @click=${()=>{this._compactDrawer=this._compactDrawer==="browse"?"":"browse"}}
                        >
                          <ha-icon icon="mdi:folder-music"></ha-icon>
                        </button>
                      `:t``}
                </div>
              </div>
            </div>
          </div>

          ${e.isOn?this._renderVolumeRow(e.groupCoordinatorId,e.volumePct,e.muted,this._linkVolumes):t``}

          ${this._compactDrawer==="link"&&a.length>1?t`
                <div class="compact-drawer thin-scroll">
                  ${this._renderQuickLinkStrip(e,a)}
                  ${s>0?t`
                        <div style="display:flex;flex-direction:column;gap:8px;padding-top:4px;">
                          ${a.filter(o=>o.isGrouped).map(o=>{let d=`vol:${o.entityId}`,p=this._dragValues[d]!==void 0?this._dragValues[d]:o.volumePct;return t`
                                <div class="slider-row">
                                  <span class="slider-label">${o.shortName}</span>
                                  <div class="slider-track vol-track">
                                    <div class="slider-fill" style="width:${o.muted?0:p}%;"></div>
                                    <input
                                      type="range"
                                      min="0"
                                      max="100"
                                      .value=${String(o.muted?0:p)}
                                      class="dimmer-range"
                                      @input=${h=>{this._dragValues={...this._dragValues,[d]:Number(h.target.value)}}}
                                      @change=${h=>{let f=Number(h.target.value),v={...this._dragValues};delete v[d],this._dragValues=v,this._commitVolume(o.entityId,f,!1)}}
                                    />
                                  </div>
                                  <span class="slider-val">${o.muted?0:p}%</span>
                                </div>
                              `})}
                        </div>
                      `:t``}
                </div>
              `:this._compactDrawer==="queue"?t`<div class="compact-drawer thin-scroll">${this._renderQueuePane(e)}</div>`:this._compactDrawer==="search"?t`<div class="compact-drawer thin-scroll">${this._renderSearchPane(e)}</div>`:this._compactDrawer==="browse"?t`<div class="compact-drawer thin-scroll">${this._renderBrowsePane(e)}</div>`:t``}
        </div>
      `}_renderMiniCard(e,a){let n=Math.max(0,a.filter(s=>s.isGrouped).length-1);return t`
        <div class="mini-strip">
          <button
            type="button"
            class="row-thumb"
            style="border:none;padding:0;cursor:pointer;"
            @click=${()=>{this._popupOpen=!0}}
          >
            ${e.artworkUrl?t`<img src="${e.artworkUrl}" alt="" />`:t`<ha-icon .icon=${e.icon}></ha-icon>`}
          </button>
          <div class="row-meta" style="cursor:pointer;" @click=${()=>{this._popupOpen=!0}}>
            <div class="row-title">${e.title}</div>
            <div class="row-sub">${e.name}${n>0?` +${n}`:""}</div>
          </div>
          <button
            type="button"
            class="compact-play-btn ${e.isPlaying?"playing":""}"
            aria-label="Play or Pause"
            @click=${s=>{this._togglePlayPause(e,s)}}
          >
            <ha-icon .icon=${e.isPlaying?"mdi:pause":"mdi:play"}></ha-icon>
          </button>
          <button
            type="button"
            class="icon-circle-btn sm muted"
            aria-label="Next"
            @click=${()=>this.hass?.callService("media_player","media_next_track",{entity_id:e.queueEntityId})}
          >
            <ha-icon icon="mdi:skip-next"></ha-icon>
          </button>
        </div>
      `}_renderHubCard(e,a,n){let s=this._isDesktop,l=s?[{id:"queue",icon:"mdi:playlist-music",label:"Queue"},{id:"search",icon:"mdi:magnify",label:"Search"},{id:"browse",icon:"mdi:folder-music",label:"Browse"},{id:"rooms",icon:"mdi:speaker-multiple",label:"Rooms"}]:[{id:"now",icon:"mdi:home",label:"Now"},{id:"search",icon:"mdi:magnify",label:"Search"},{id:"browse",icon:"mdi:folder-music",label:"Browse"},{id:"queue",icon:"mdi:playlist-music",label:"Queue"}],o=s?this._hubTab:this._mobileTab,d=p=>p==="queue"?this._renderQueuePane(e):p==="search"?this._renderSearchPane(e):p==="browse"?this._renderBrowsePane(e):p==="rooms"?this._renderRoomsPane(e,a,n):this._renderNowPlayingPane(e,a,n,!0);return t`
        <div class="hub-shell ${s?"desktop":""}">
          ${s?t`
                <div class="hub-now-col thin-scroll">
                  ${this._renderNowPlayingPane(e,a,n,!0)}
                </div>
                <div class="hub-right-col">${d(this._hubTab)}</div>
              `:t`<div class="hub-right-col">${d(this._mobileTab)}</div>`}

          <div class="hub-footer">
            ${!s&&this._mobileTab!=="now"?t`
                  <div class="mini-bar">
                    <button
                      type="button"
                      class="media-row-main"
                      @click=${()=>{this._mobileTab="now"}}
                    >
                      <div class="row-thumb">
                        ${e.artworkUrl?t`<img src="${e.artworkUrl}" alt="" />`:t`<ha-icon .icon=${e.icon}></ha-icon>`}
                      </div>
                      <div class="row-meta">
                        <div class="row-title">${e.title}</div>
                        <div class="row-sub">${e.name}</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      class="compact-play-btn ${e.isPlaying?"playing":""}"
                      aria-label="Play or Pause"
                      @click=${p=>{this._togglePlayPause(e,p)}}
                    >
                      <ha-icon .icon=${e.isPlaying?"mdi:pause":"mdi:play"}></ha-icon>
                    </button>
                  </div>
                `:t``}
            <div class="hub-nav-wrap">
              <div class="popup-tabs" role="tablist">
                ${l.map(p=>t`
                    <button
                      type="button"
                      role="tab"
                      class="popup-tab ${o===p.id?"active-tab":""}"
                      aria-selected=${o===p.id?"true":"false"}
                      @click=${()=>{this._markInteraction(),s?this._hubTab=p.id:this._mobileTab=p.id}}
                    >
                      <ha-ripple></ha-ripple>
                      <ha-icon .icon=${p.icon}></ha-icon>
                      <span>${p.label}</span>
                    </button>
                  `)}
              </div>
            </div>
          </div>
        </div>
      `}_renderSettingsSheet(e,a,n){if(!this._settingsOpen||!this.hass)return t``;let{numbers:s,switches:l,selects:o,deviceNames:d}=xe(this.hass,{entityId:e.hardwareEntityId||e.entityId,maEntityId:e.maEntityId,speakerGroupEntityId:e.groupCoordinatorId}),p=[e.name,e.stateObj?.attributes?.friendly_name,...d],h=!!(e.isMass&&e.maEntityId&&this._maQueueInfo),f=!!(this._maQueueInfo&&$(this.hass,"set_autoplay")),v=!!(this._maQueueInfo&&$(this.hass,"set_crossfade"));return t`
        <div class="popup-overlay ${a?"scoped":"sub-sheet"}" style="${a?"":n}" data-popup-kind="settings" @click=${m=>{m.target===m.currentTarget&&(this._settingsOpen=!1)}}>
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button type="button" class="close-button" aria-label="Close" @click=${()=>{this._settingsOpen=!1}}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-badge-icon"><ha-icon icon="mdi:tune"></ha-icon></div>
              <div class="popup-title-stack">
                <h3>${e.name} Settings</h3>
                <div class="popup-header-sub">Audio EQ &amp; Music Assistant queue</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              ${h&&this._maQueueInfo?t`
                    <div class="settings-group">
                      <div style="display:flex;align-items:center;justify-content:space-between;">
                        <span class="section-label">Music Assistant Queue</span>
                        ${this._maQueueInfo.smart_fades_active?t`<span class="mini-pill neutral">Smart Fades</span>`:t``}
                      </div>
                      ${f?t`
                            <div
                              class="surface-row clickable ${this._maQueueInfo.autoplay_enabled?"active":""}"
                              @click=${async()=>{if(!this.hass||!e.maEntityId||!this._maQueueInfo)return;let m=!this._maQueueInfo.autoplay_enabled;this._maQueueInfo={...this._maQueueInfo,autoplay_enabled:m};try{await Ee(this.hass,e.maEntityId,m)}catch{this._showToast("Could not update autoplay"),this._maQueueInfo=await ee(this.hass,e.maEntityId,!0)}}}
                            >
                              <div class="row-leading">
                                <span class="row-icon"><ha-icon icon="mdi:infinity"></ha-icon></span>
                                <span class="row-title">Autoplay (Don't Stop the Music)</span>
                              </div>
                              <button type="button" class="m3-switch ${this._maQueueInfo.autoplay_enabled?"on":""}" role="switch" aria-checked=${this._maQueueInfo.autoplay_enabled?"true":"false"}></button>
                            </div>
                          `:t``}
                      ${v?t`
                            <div
                              class="surface-row clickable ${this._maQueueInfo.crossfade_enabled?"active":""}"
                              @click=${async()=>{if(!this.hass||!e.maEntityId||!this._maQueueInfo)return;let m=!this._maQueueInfo.crossfade_enabled;this._maQueueInfo={...this._maQueueInfo,crossfade_enabled:m};try{await Se(this.hass,e.maEntityId,m)}catch{this._showToast("Could not update crossfade"),this._maQueueInfo=await ee(this.hass,e.maEntityId,!0)}}}
                            >
                              <div class="row-leading">
                                <span class="row-icon"><ha-icon icon="mdi:waveform"></ha-icon></span>
                                <span class="row-title">MA Queue Crossfade</span>
                              </div>
                              <button type="button" class="m3-switch ${this._maQueueInfo.crossfade_enabled?"on":""}" role="switch" aria-checked=${this._maQueueInfo.crossfade_enabled?"true":"false"}></button>
                            </div>
                          `:t``}
                    </div>
                  `:t``}

              ${s.length>0?t`
                    <div class="settings-group">
                      <span class="section-label">Equalizer &amp; Levels</span>
                      ${s.map(m=>{let w=Number(m.state)||0,b=this._dragValues[m.entity_id]!==void 0?this._dragValues[m.entity_id]:w,x=Number(m.attributes.min??-10),g=Number(m.attributes.max??10),_=Number(m.attributes.step??1),k=g>x?Math.max(0,Math.min(100,(b-x)/(g-x)*100)):0,y=Y(String(m.attributes.friendly_name||m.entity_id),p),P=String(m.attributes.unit_of_measurement||"");return t`
                          <div class="slider-row">
                            <span class="slider-label">${y}</span>
                            <div class="slider-track">
                              <div class="slider-fill" style="width:${k}%;"></div>
                              <input
                                type="range"
                                min="${x}"
                                max="${g}"
                                step="${_}"
                                .value=${String(b)}
                                class="dimmer-range"
                                aria-label="${y}"
                                @input=${E=>{this._dragValues={...this._dragValues,[m.entity_id]:Number(E.target.value)}}}
                                @change=${E=>{let U=Number(E.target.value),q={...this._dragValues};delete q[m.entity_id],this._dragValues=q,this.hass?.callService("number","set_value",{entity_id:m.entity_id,value:U})}}
                              />
                            </div>
                            <span class="slider-val">${b>0&&!P?`+${b}`:b}${P}</span>
                          </div>
                        `})}
                    </div>
                  `:t``}

              ${l.length>0?t`
                    <div class="settings-group">
                      <span class="section-label">Audio Features</span>
                      ${l.map(m=>{let b=(this._optStates[m.entity_id]??m.state)==="on",x=Y(String(m.attributes.friendly_name||m.entity_id),p);return t`
                          <div
                            class="surface-row clickable ${b?"active":""}"
                            @click=${()=>{this._optStates={...this._optStates,[m.entity_id]:b?"off":"on"},this.hass?.callService("switch","toggle",{entity_id:m.entity_id})}}
                          >
                            <span class="row-title">${x}</span>
                            <button type="button" class="m3-switch ${b?"on":""}" role="switch" aria-checked=${b?"true":"false"}></button>
                          </div>
                        `})}
                    </div>
                  `:t``}

              ${o.length>0?t`
                    <div class="settings-group">
                      <span class="section-label">Audio Modes</span>
                      ${o.map(m=>{let w=Y(String(m.attributes.friendly_name||m.entity_id),p),b=Array.isArray(m.attributes.options)?m.attributes.options:[];return t`
                          <div class="surface-row">
                            <span class="row-title">${w}</span>
                            <select
                              class="m3-select"
                              .value=${m.state}
                              @change=${x=>{this.hass?.callService("select","select_option",{entity_id:m.entity_id,option:x.target.value})}}
                            >
                              ${b.map(x=>t`<option value="${x}" ?selected=${x===m.state}>${x}</option>`)}
                            </select>
                          </div>
                        `})}
                    </div>
                  `:t``}

              ${!h&&s.length===0&&l.length===0&&o.length===0?t`<div class="empty-state">No adjustable settings found for ${e.name}.</div>`:t``}
            </div>
          </div>
        </div>
      `}_renderDiscoverSheet(e,a,n){return this._discoverOpen?t`
        <div class="popup-overlay ${a?"scoped":"sub-sheet"}" style="${a?"":n}" data-popup-kind="discover" @click=${s=>{s.target===s.currentTarget&&(this._discoverOpen=!1)}}>
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button type="button" class="close-button" aria-label="Close" @click=${()=>{this._discoverOpen=!1}}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-badge-icon"><ha-icon icon="mdi:radio-tower"></ha-icon></div>
              <div class="popup-title-stack">
                <h3>Radio &amp; Similar Music</h3>
                <div class="popup-header-sub">${e.title}</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              <div class="chip-strip">
                ${e.rawTitle?t`<button type="button" class="action-pill primary" @click=${()=>{this._startRadio(e,"track")}}>Song Radio</button>`:t``}
                ${e.rawArtist?t`<button type="button" class="action-pill" @click=${()=>{this._startRadio(e,"artist")}}>Artist Radio</button>`:t``}
                ${e.rawAlbum?t`<button type="button" class="action-pill" @click=${()=>{this._startRadio(e,"album")}}>Album Radio</button>`:t``}
              </div>

              <div class="popup-tabs cols-2">
                <button
                  type="button"
                  class="popup-tab inline ${this._discoverTab==="tracks"?"active-tab":""}"
                  @click=${()=>{this._discoverTab="tracks",this._openDiscover(e)}}
                >
                  <ha-icon icon="mdi:playlist-music"></ha-icon>
                  <span>Similar Tracks</span>
                </button>
                <button
                  type="button"
                  class="popup-tab inline ${this._discoverTab==="artists"?"active-tab":""}"
                  @click=${()=>{this._discoverTab="artists",this._openDiscover(e)}}
                >
                  <ha-icon icon="mdi:account-group"></ha-icon>
                  <span>Similar Artists</span>
                </button>
              </div>

              ${this._discoverLoading?t`<div class="empty-state">Finding similar music...</div>`:this._discoverError?t`<div class="empty-state">${this._discoverError}</div>`:this._discoverTab==="tracks"?t`
                        ${this._similarTracks.length>0?t`
                              <div style="display:flex;justify-content:flex-end;">
                                <button
                                  type="button"
                                  class="text-action-btn"
                                  @click=${async()=>{if(!this.hass||!e.maEntityId)return;let s=this._similarTracks.map(o=>o.media_content_id),l=await je(this.hass,e.maEntityId,s,"add");this._discoverOpen=!1,this._showToast(`Queued ${l.queued} similar tracks`)}}
                                >
                                  Queue All (${this._similarTracks.length})
                                </button>
                              </div>
                            `:t``}
                        ${this._similarTracks.map(s=>t`
                            <div class="media-list-row">
                              <button
                                type="button"
                                class="media-row-main"
                                @click=${async()=>{!this.hass||!e.maEntityId||(await H(this.hass,e.maEntityId,s.media_content_id,"track","next"),this._showToast(`Queued next: ${s.media_title}`))}}
                              >
                                <div class="row-thumb">
                                  ${s.local_image_encoded||s.media_image?t`<img src="${s.local_image_encoded||s.media_image}" alt="" loading="lazy" />`:t`<ha-icon icon="mdi:music-note"></ha-icon>`}
                                </div>
                                <div class="row-meta">
                                  <div class="row-title">${s.media_title}</div>
                                  <div class="row-sub">${s.media_artist||""}</div>
                                </div>
                              </button>
                              <ha-icon icon="mdi:plus" style="--mdc-icon-size:18px;color:var(--mp-on-muted, var(--m3-on-surface-variant));"></ha-icon>
                            </div>
                          `)}
                      `:t`
                        <div class="browse-grid">
                          ${this._similarArtists.map(s=>t`
                              <button
                                type="button"
                                class="browse-card"
                                @click=${async()=>{!this.hass||!e.maEntityId||(await oe(this.hass,e.entityId,e.maEntityId,s.uri,"artist"),this._discoverOpen=!1,this._showToast(`Started ${s.name} Radio`))}}
                              >
                                <div class="browse-art">
                                  ${s.image?t`<img src="${s.image}" alt="" loading="lazy" />`:t`<ha-icon icon="mdi:account-music"></ha-icon>`}
                                </div>
                                <div class="browse-text">
                                  <div class="row-title">${s.name}</div>
                                  <div class="row-sub">Start radio</div>
                                </div>
                              </button>
                            `)}
                        </div>
                      `}
            </div>
          </div>
        </div>
      `:t``}_renderRoomSwitcherSheet(e,a,n,s){if(!this._roomSwitcherOpen)return t``;let l=a.map(d=>D(this.hass,d)),o=l.filter(d=>d.isPlaying).length;return t`
        <div class="popup-overlay ${n?"scoped":"sub-sheet"}" style="${n?"":s}" data-popup-kind="roomSwitcher" @click=${d=>{d.target===d.currentTarget&&(this._roomSwitcherOpen=!1)}}>
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button type="button" class="close-button" aria-label="Close" @click=${()=>{this._roomSwitcherOpen=!1}}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-badge-icon"><ha-icon icon="mdi:speaker-multiple"></ha-icon></div>
              <div class="popup-title-stack">
                <h3>Switch Active Room</h3>
                <div class="popup-header-sub">${o>0?`${o} playing \xB7 `:""}${a.length} rooms</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              ${l.map(d=>{let p=d.entityId===e.entityId,h=d.isPlaying?"Playing":d.isPaused?"Paused":d.state.charAt(0).toUpperCase()+d.state.slice(1),f=(d.isPlaying||d.isPaused)&&d.rawTitle?[d.rawTitle,d.rawArtist].filter(Boolean).join(" \xB7 "):h;return t`
                  <div
                    class="surface-row clickable ${p?"active":""}"
                    @click=${()=>{this._markInteraction(),this._activeEntityId=d.entityId,this._mixerOpen=!1,this._roomSwitcherOpen=!1}}
                  >
                    <div class="row-leading">
                      <div class="row-thumb">
                        ${d.artworkUrl?t`<img src="${d.artworkUrl}" alt="" />`:t`<ha-icon .icon=${d.icon}></ha-icon>`}
                      </div>
                      <div class="row-meta">
                        <div class="room-title-row">
                          <div class="row-title">${d.name}</div>
                          ${p?t`<span class="mini-pill">Active</span>`:t``}
                        </div>
                        <div class="row-sub">${f}</div>
                      </div>
                    </div>
                    <div class="room-row-actions">
                      <span class="mini-pill ${d.isPlaying?"playing":"neutral"}">${h}</span>
                      <button
                        type="button"
                        class="icon-circle-btn sm ${d.isPlaying?"active":"filled"}"
                        aria-label="${d.isPlaying?"Pause":"Play"} ${d.name}"
                        title="${d.isPlaying?"Pause":"Play"}"
                        ?disabled=${d.state==="unavailable"}
                        @click=${v=>{this._togglePlayPause(d,v)}}
                      >
                        <ha-ripple></ha-ripple>
                        <ha-icon .icon=${d.isPlaying?"mdi:pause":"mdi:play"}></ha-icon>
                      </button>
                    </div>
                  </div>
                `})}
            </div>
          </div>
        </div>
      `}_renderTransferSheet(e,a,n){if(!this._transferOpen||!this.hass||!e.maEntityId)return t``;let s=Ve(this.hass,e.maEntityId);return t`
        <div class="popup-overlay ${a?"scoped":"sub-sheet"}" style="${a?"":n}" data-popup-kind="transfer" @click=${l=>{l.target===l.currentTarget&&(this._transferOpen=!1)}}>
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button type="button" class="close-button" aria-label="Close" @click=${()=>{this._transferOpen=!1}}>
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-badge-icon"><ha-icon icon="mdi:transfer"></ha-icon></div>
              <div class="popup-title-stack">
                <h3>Transfer Queue</h3>
                <div class="popup-header-sub">From ${e.name}</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              ${s.length===0?t`<div class="empty-state">No other Music Assistant players available.</div>`:s.map(l=>t`
                      <div
                        class="surface-row clickable"
                        @click=${async()=>{!this.hass||!e.maEntityId||(await Ue(this.hass,e.maEntityId,l.entityId),this._transferOpen=!1,this._showToast(`Transferred queue to ${l.name}`))}}
                      >
                        <div class="row-leading">
                          <span class="row-icon"><ha-icon icon="mdi:speaker"></ha-icon></span>
                          <span class="row-title">${l.name}</span>
                        </div>
                        <ha-icon icon="mdi:chevron-right"></ha-icon>
                      </div>
                    `)}
            </div>
          </div>
        </div>
      `}_renderFullPopup(e,a,n){if(!this._popupOpen)return t``;let s=ae(this._artworkPalette);return t`
        <div
          class="popup-overlay"
          data-popup-kind="full"
          style="${s}"
          @click=${l=>{l.target===l.currentTarget&&(this._popupOpen=!1)}}
        >
          <div class="popup-content" role="dialog" aria-modal="true">
            <div class="drag-handle"></div>
            <div class="popup-header">
              <button
                type="button"
                class="close-button"
                aria-label="Close"
                @click=${()=>{this._popupOpen=!1}}
              >
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
              <div class="popup-title-stack">
                <h3>${e.name}</h3>
                <div class="popup-header-sub">${e.title}</div>
              </div>
            </div>
            <div class="popup-body thin-scroll">
              ${this._renderNowPlayingPane(e,a,n,!1)}
            </div>
          </div>
        </div>
      `}render(){if(!this.config||!this.hass)return t``;let e=B(this.config),a=this._getActiveModel();if(!a)return t``;let n=ye(this.hass,a,this.config,e),s=this._getLayout(),l=this.config.mode||"card",o=this.config.use_art_colors!==!1?ae(this._artworkPalette):"",d=s==="hub"&&this.config.height?`height:${typeof this.config.height=="number"?`${this.config.height}px`:this.config.height};`:s==="hub"&&l==="card"?"height:700px;":"",p=["mp-card",`layout-${s}`,`mode-${l}`,this.config.use_art_colors!==!1&&this._artworkPalette?"has-art-palette":"",this.config.options?.transparent_background_on_home?"transparent-home":""].filter(Boolean).join(" "),h=s==="hub"&&!this._popupOpen,f=t`
        ${this._renderRoomSwitcherSheet(a,e,h,o)}
        ${this._renderTransferSheet(a,h,o)}
        ${this._renderSettingsSheet(a,h,o)}
        ${this._renderDiscoverSheet(a,h,o)}
      `;return t`
        <ha-card class="${p}" style="${o}${o?";":""}${d}">
          ${s==="hub"?this._renderHubCard(a,n,e):s==="mini"?this._renderMiniCard(a,n):this._renderCompactCard(a,n)}
          ${h?f:t``}
        </ha-card>
        ${this._renderFullPopup(a,n,e)}
        ${h?t``:f}
        <div class="toast ${this._toastVisible?"show":""}" role="status" aria-live="polite">
          ${this._toastMessage}
        </div>
      `}}}function Je(i){let{LitElement:r,html:t,css:c}=i;return class extends r{static get properties(){return{hass:{type:Object},config:{type:Object}}}constructor(){super(),this.config={}}setConfig(e){this.config={...e}}_emit(e){this.config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_updateField(e,a){let n={...this.config};a===""||a===void 0||a===null?delete n[e]:n[e]=a,this._emit(n)}_updateOption(e,a){let n={...this.config.options||{}};a===""||a===void 0||a===null?delete n[e]:n[e]=a,this._updateField("options",n)}_getRoomsList(){return(Array.isArray(this.config.media_players)?this.config.media_players:[]).map(a=>typeof a=="string"?{entity_id:a,can_be_grouped:!0}:{...a})}_setRoomsList(e){this._updateField("media_players",e)}render(){if(!this.hass||!this.config)return t``;let e=this.config,a=e.options||{},n=this._getRoomsList();return t`
        <div class="editor-container">
          <details class="section-card" open>
            <summary class="section-header">Layout &amp; Player</summary>
            <div class="section-content">
              <div class="grid-2">
                <div class="field-col">
                  <label class="field-label">Layout Mode</label>
                  <select
                    class="input-select"
                    .value=${e.layout||"auto"}
                    @change=${s=>this._updateField("layout",s.target.value)}
                  >
                    <option value="auto">Auto (Detect from Config)</option>
                    <option value="hub">Hub (Multi-Room)</option>
                    <option value="compact">Compact (Room / TV)</option>
                    <option value="mini">Mini Strip</option>
                  </select>
                </div>
                <div class="field-col">
                  <label class="field-label">Card Mode (Hub)</label>
                  <select
                    class="input-select"
                    .value=${e.mode||"card"}
                    @change=${s=>this._updateField("mode",s.target.value)}
                  >
                    <option value="card">Card</option>
                    <option value="panel">Panel</option>
                    <option value="in-card">In-Card</option>
                  </select>
                </div>
              </div>

              <ha-selector
                .hass=${this.hass}
                .selector=${{entity:{domain:"media_player"}}}
                .value=${e.entity_id||e.entity||""}
                .label=${"Primary Media Player"}
                @value-changed=${s=>this._updateField("entity_id",s.detail?.value)}
              ></ha-selector>

              <div class="grid-2">
                <div class="field-col">
                  <label class="field-label">Custom Name (Optional)</label>
                  <input
                    class="input-text"
                    type="text"
                    .value=${e.name||""}
                    placeholder="Auto from entity"
                    @change=${s=>this._updateField("name",s.target.value)}
                  />
                </div>
                <div class="field-col">
                  <label class="field-label">Height (Hub)</label>
                  <input
                    class="input-text"
                    type="text"
                    .value=${e.height?String(e.height):""}
                    placeholder="700px"
                    @change=${s=>this._updateField("height",s.target.value)}
                  />
                </div>
              </div>

              <div class="toggle-row">
                <span>Dynamic Album Art Colors</span>
                <ha-switch
                  .checked=${e.use_art_colors!==!1}
                  @change=${s=>this._updateField("use_art_colors",s.target.checked)}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Tap Artwork Opens Popup (Compact / Mini)</span>
                <ha-switch
                  .checked=${e.tap_opens_popup===!0}
                  @change=${s=>this._updateField("tap_opens_popup",s.target.checked)}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Show Volume Step Buttons (− / +)</span>
                <ha-switch
                  .checked=${a.show_volume_step_buttons===!0}
                  @change=${s=>this._updateOption("show_volume_step_buttons",s.target.checked)}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Always Show Power Button</span>
                <ha-switch
                  .checked=${a.always_show_power_button===!0}
                  @change=${s=>this._updateOption("always_show_power_button",s.target.checked)}
                ></ha-switch>
              </div>
            </div>
          </details>

          <details class="section-card">
            <summary class="section-header">Behavior &amp; Filtering</summary>
            <div class="section-content">
              <div class="field-col">
                <label class="field-label">Active Player Detection</label>
                <select
                  class="input-select"
                  .value=${a.player_is_active_when||"playing"}
                  @change=${s=>this._updateOption("player_is_active_when",s.target.value)}
                >
                  <option value="playing">Playing Only</option>
                  <option value="playing_or_paused">Playing or Paused</option>
                </select>
              </div>

              <div class="toggle-row">
                <span>Disable Auto Room Focus Switching</span>
                <ha-switch
                  .checked=${e.disable_player_focus_switching===!0}
                  @change=${s=>this._updateField("disable_player_focus_switching",s.target.checked)}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Hide When Off (Compact)</span>
                <ha-switch
                  .checked=${a.hide_when_off===!0}
                  @change=${s=>this._updateOption("hide_when_off",s.target.checked)}
                ></ha-switch>
              </div>

              <div class="toggle-row">
                <span>Hide When Group Child (Compact)</span>
                <ha-switch
                  .checked=${a.hide_when_group_child===!0}
                  @change=${s=>this._updateOption("hide_when_group_child",s.target.checked)}
                ></ha-switch>
              </div>

              <ha-selector
                .hass=${this.hass}
                .selector=${{entity:{domain:"media_player"}}}
                .value=${e.ma_entity_id||""}
                .label=${"Music Assistant Override (Auto-discovered by default)"}
                @value-changed=${s=>this._updateField("ma_entity_id",s.detail?.value)}
              ></ha-selector>
            </div>
          </details>

          <details class="section-card">
            <summary class="section-header">Multi-Room Speakers (${n.length})</summary>
            <div class="section-content">
              ${n.map((s,l)=>t`
                  <div class="room-item">
                    <div class="grid-2">
                      <div class="field-col">
                        <label class="field-label">Entity</label>
                        <input
                          class="input-text"
                          type="text"
                          .value=${s.entity_id||""}
                          @change=${o=>{let d=[...n];d[l]={...s,entity_id:o.target.value},this._setRoomsList(d)}}
                        />
                      </div>
                      <div class="field-col">
                        <label class="field-label">Label</label>
                        <input
                          class="input-text"
                          type="text"
                          .value=${s.name||""}
                          placeholder="Auto"
                          @change=${o=>{let d=[...n];d[l]={...s,name:o.target.value},this._setRoomsList(d)}}
                        />
                      </div>
                    </div>
                    <div class="toggle-row">
                      <span>Can Be Grouped</span>
                      <div style="display:flex;align-items:center;gap:8px;">
                        <ha-switch
                          .checked=${s.can_be_grouped!==!1}
                          @change=${o=>{let d=[...n];d[l]={...s,can_be_grouped:o.target.checked},this._setRoomsList(d)}}
                        ></ha-switch>
                        <button
                          type="button"
                          class="remove-btn"
                          @click=${()=>{let o=n.filter((d,p)=>p!==l);this._setRoomsList(o)}}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                `)}

              <ha-selector
                .hass=${this.hass}
                .selector=${{entity:{domain:"media_player"}}}
                .value=${""}
                .label=${"Add Room Speaker"}
                @value-changed=${s=>{let l=s.detail?.value;l&&(n.some(o=>o.entity_id===l)||this._setRoomsList([...n,{entity_id:l,can_be_grouped:!0}]))}}
              ></ha-selector>
            </div>
          </details>
        </div>
      `}static get styles(){return c`
        :host {
          font-family: var(--ha-font-family-body, var(--font-family, inherit));
          --m3-surface: var(--md-sys-color-surface-container, rgba(128, 128, 128, 0.08));
          --m3-on-surface: var(--md-sys-color-on-surface, var(--primary-text-color));
          --m3-on-surface-variant: var(--md-sys-color-on-surface-variant, var(--secondary-text-color));
          --m3-outline-variant: var(--md-sys-color-outline-variant, var(--divider-color, rgba(128, 128, 128, 0.22)));
          --m3-primary: var(--md-sys-color-primary, var(--primary-color, #0284c7));
          --m3-radius-lg: var(--md-sys-shape-corner-large, 16px);
          --m3-focus-ring: var(--wa-focus-ring, 3px solid var(--md-sys-color-secondary, var(--m3-primary)));
        }
        select:focus-visible,
        input:focus-visible,
        summary:focus-visible,
        button:focus-visible {
          outline: var(--m3-focus-ring);
          outline-offset: 2px;
        }
        .editor-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 8px 0;
          color: var(--m3-on-surface);
        }
        .section-card {
          border: 1px solid var(--m3-outline-variant);
          border-radius: var(--m3-radius-lg);
          background: var(--m3-surface);
          overflow: hidden;
        }
        .section-header {
          padding: 12px 14px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          color: var(--m3-on-surface);
        }
        .section-content {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border-top: 1px solid var(--m3-outline-variant);
        }
        .grid-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .field-col {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .field-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--m3-on-surface-variant);
        }
        .input-select,
        .input-text {
          min-height: 40px;
          padding: 8px 10px;
          border-radius: var(--md-sys-shape-corner-extra-small, 4px);
          border: 1px solid var(--md-sys-color-outline, var(--m3-outline-variant));
          background: transparent;
          color: var(--m3-on-surface);
          font-family: inherit;
          box-sizing: border-box;
        }
        .toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 500;
          gap: 8px;
        }
        .room-item {
          padding: 10px;
          border: 1px solid var(--m3-outline-variant);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .remove-btn {
          border: 1px solid var(--m3-outline-variant);
          background: transparent;
          color: var(--error-color, #dc2626);
          border-radius: 9999px;
          padding: 4px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}}}function et(){let i=customElements.get("ha-panel-lovelace")||customElements.get("hui-entities-card")||customElements.get("hui-masonry-view")||customElements.get("hc-main");if(!i)return null;let r=Object.getPrototypeOf(i);return!r||!r.prototype?.html||!r.prototype?.css?null:{LitElement:r,html:r.prototype.html,css:r.prototype.css}}function de(i){let r=et();if(r){i(r);return}Promise.race([customElements.whenDefined("ha-panel-lovelace"),customElements.whenDefined("hui-entities-card"),customElements.whenDefined("hui-masonry-view"),customElements.whenDefined("hc-main")]).then(()=>{let t=et();t?i(t):setTimeout(()=>de(i),50)})}var Mt="2.0.6";console.info(`%c PASSABLE-MEDIA-PLAYER-CARD %c v${Mt} IS LOADED `,"color: white; background: #0284c7; font-weight: bold; padding: 2px 6px; border-radius: 4px 0 0 4px;","color: #0284c7; background: #e0f2fe; font-weight: bold; padding: 2px 6px; border-radius: 0 4px 4px 0;");var Et=["passable-media-player-card","passable-multi-media-player-card","passable-massive-media-player-card","passable-chip-media-player-group-card","mediocre-media-player-card","mediocre-multi-media-player-card","mediocre-massive-media-player-card","mediocre-chip-media-player-group-card"],St=["passable-media-player-card-editor","passable-multi-media-player-card-editor","passable-massive-media-player-card-editor"];de(i=>{let r=Ze(i),t=Je(i);for(let c of St)customElements.get(c)||customElements.define(c,class extends t{});for(let c of Et)customElements.get(c)||customElements.define(c,class extends r{})});window.customCards=window.customCards||[];window.customCards.some(i=>i.type==="passable-media-player-card")||window.customCards.push({type:"passable-media-player-card",name:"Passable Media Player Card",preview:!0,description:"Native Lit Material 3 Expressive media player card with Music Assistant, mass_queue, inline Sonos quick-linking, group volume mixer, and device-scoped EQ settings.",documentationURL:"https://github.com/GBear09/passable-media-player-card"});window.customCards.some(i=>i.type==="passable-multi-media-player-card")||window.customCards.push({type:"passable-multi-media-player-card",name:"Passable Multi Media Player Card",preview:!0,description:"Multi-room Hub alias for Passable Media Player Card with inline Sonos speaker linking.",documentationURL:"https://github.com/GBear09/passable-media-player-card"});})();
