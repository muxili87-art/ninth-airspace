(()=>{var k0=[[-690,-1090,426,570,225],[666,-1570,420,710,304],[1020,-2900,620,450,178],[-950,-4200,590,740,320],[1120,-5700,730,790,216],[-1250,-7540,870,570,310],[850,-9350,560,890,222],[-990,-10900,540,740,236],[-1460,-2260,520,650,320],[920,300,620,450,204],[-540,790,760,420,154],[1640,-840,490,390,120]],nt=80,fr=nt+1;function wa(n,e){let t=Math.imul(n,521288629)^Math.imul(e,1597334677);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/2147483648-1}function ts(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,o=e-i,r=s*s*(3-2*s),a=o*o*(3-2*o);return((1-r)*wa(t,i)+r*wa(t+1,i))*(1-a)+((1-r)*wa(t,i+1)+r*wa(t+1,i+1))*a}function O0(n,e,t,i){let s=n*n+e*e;if(s>=1)return-8;let o=n+i*17,r=e-i*29,a=ts(o*3.2,r*3.2),c=1-s+.15*a+.077*ts(o*8,r*8)+.035*ts(o*17,r*17);if(c<=0)return-8;let l=.76+.115*Math.sin(8*n+5*e+i)+.09*Math.cos(15*e-3*n+a)+.032*Math.sin(25*n+21*e),h=.56-Math.abs(ts(5*o+a,6*r))-.5*Math.abs(ts(13*o,12*r))-.24*Math.abs(ts(24*o,31*r)),u=t*Math.pow(Math.min(1.03,c),1.62)*(l+.25*h);return Math.min(t*1.035,Math.max(-8,u-8-10*Math.max(0,s-.78)))}var Ai=k0.map(([n,e,t,i,s],o)=>{let r=new Float32Array(fr*fr);for(let a=0;a<=nt;a++)for(let c=0;c<=nt;c++)r[c+a*fr]=O0(c*2/nt-1,a*2/nt-1,s,o);return{x:n,z:e,w:t,d:i,values:r}});function Yt(n,e){let t=0;for(let i=0;i<Ai.length;i++){let s=Ai[i],o=n-s.x,r=e-s.z;if(Math.abs(o)>=s.w||Math.abs(r)>=s.d)continue;let a=(o/s.w+1)*nt*.5,c=(r/s.d+1)*nt*.5,l=Math.min(nt-1,Math.floor(a)),h=Math.min(nt-1,Math.floor(c)),u=a-l,f=c-h,d=l+h*fr,g=s.values,x=g[d]*(1-Math.max(u,f))+g[d+fr+1]*Math.min(u,f)+(u>f?g[d+1]*(u-f):g[d+fr]*(f-u));t=Math.max(t,x)}return t}function $t(n,e){let t=Math.ceil(Math.hypot(n.x-e.x,n.z-e.z)/35);for(let i=1;i<t;i++){let s=i/t;if(Yt(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s)>n.y+(e.y-n.y)*s)return!1}return!0}var ns=2*Math.PI,B0=Ai.map(n=>{let e=new Path2D,t=[];for(let i=0;i<=nt;i+=2){let s=nt,o=0;for(let a=0;a<=nt;a++)n.values[i*(nt+1)+a]>1&&(s=Math.min(s,a),o=a);if(o<=s)continue;let r=n.z+n.d*(2*i/nt-1);e.lineTo(n.x+n.w*(2*s/nt-1),r),t.push([n.x+n.w*(2*o/nt-1),r])}for(let i of t.reverse())e.lineTo(...i);return e.closePath(),{path:e,x:n.x,z:n.z,size:Math.max(n.w,n.d)}}),Ol=new WeakMap,Ms;function V0(){if(Ms)return Ms;Ms=document.createElement("canvas"),Ms.width=Ms.height=384;let n=Ms.getContext("2d");n.translate(192,192);for(let e=0;e<96;e++)n.fillStyle="rgba(70,255,179,"+.24*(1-e/96)**2+")",n.beginPath(),n.moveTo(0,0),n.arc(0,0,191,-(e+1)*.016,-e*.016),n.fill();return n.fillStyle="#76ffd58c",n.fillRect(0,-1,191,1.8),Ms}function Ta(n,e,t,i,s,o,r,a=!1){let c=(o-2)/r,l=Math.cos(t.h),h=Math.sin(t.h),u=x=>((x.x-t.x)*l+(x.z-t.z)*h)*c,f=x=>((x.z-t.z)*l-(x.x-t.x)*h)*c,d=(x,p)=>{n.beginPath(),n.arc(0,0,x,0,ns),n.strokeStyle=p,n.stroke()};n.save(),n.translate(i,s),n.lineWidth=1,n.textAlign="center",n.textBaseline="middle",d(o+3,"#81dfcd80"),n.fillStyle="#021719e8",n.fill(),n.save(),d(o,"#7cfacbb0"),n.clip(),n.save(),n.rotate(-t.h),n.scale(c,c),n.translate(-t.x,-t.z),n.fillStyle="#15433c",n.strokeStyle="#408372",n.lineWidth=.72/c;for(let x of B0)Math.abs(x.x-t.x)<r+x.size&&Math.abs(x.z-t.z)<r+x.size&&(n.fill(x.path),n.stroke(x.path));n.restore();for(let x of[.25,.5,.75])d(x*o,x===.5?"#7ef5cb69":"#70eab937");n.fillStyle="#92ffda44",n.fillRect(-o,0,2*o,.7),n.fillRect(0,-o,.7,2*o),n.save();for(let x of[-.52,.52])n.save(),n.rotate(x),n.fillRect(0,-o,.8,o),n.restore();n.rotate(-t.h);for(let x=0;x<72;x++){let p=x%6===0;n.fillStyle=p?"#cbffea":"#a1efd3a0",n.fillRect(-.5,-o,p?1.6:1,p?7:3),n.rotate(ns/72)}n.restore();let g=(e.time*2.55-t.h)%ns;a||(n.save(),n.rotate(g),n.drawImage(V0(),-o,-o,o*2,o*2),n.restore());for(let x of e.bots){if(!x.hp||x.lost&&!e.thermal||x===e.mark&&e.faded||x.kind==="core"){Ol.delete(x);continue}let p=Ol.get(x);p||(p=[],Ol.set(x,p)),(!p.length||e.time-p[0].t>.21)&&(p.unshift({x:x.x,z:x.z,t:e.time}),p.length>6&&p.pop());let m=x.team?"#ff8169":"#66edff",M=u(x),_=f(x);n.fillStyle=m;for(let A=1;A<p.length;A++)n.globalAlpha=.78-A*.12,n.fillRect(u(p[A])-1,f(p[A])-1,2,2);n.globalAlpha=1;let y=Math.hypot(M,_),E=x===e.mark||x===e.hunter||x===e.target&&e.lock>0;if(y>o&&!E&&x.id!==e.task?.wing)continue;let T=Math.min(1,(o-6)/(y||1));n.save(),n.translate(M*T,_*T),(E||x.id===e.task?.wing||x.id===e.endless?.order?.id)&&d(7.5,x===e.hunter?"#ff572c":x.team?"#ffcf71":"#8fffff"),(g-Math.atan2(_,M)+ns*100)%ns<.44&&d(5.4,m+"90"),n.rotate(y>o?Math.atan2(M,-_):x.h-t.h),n.lineWidth=1.2,n.strokeStyle="#06171d",n.beginPath(),n.moveTo(0,-5.7),n.lineTo(4,3.6),n.lineTo(0,2),n.lineTo(-4,3.6),n.closePath(),n.stroke(),n.fill(),n.restore()}if(n.restore(),n.font="bold 10px monospace",o>=60)for(let x=0;x<4;x++){let p=x*ns/4-t.h;n.fillStyle=x?"#c9f4de":"#ffdb8c",n.fillText("NESW"[x],Math.sin(p)*(o+10),-Math.cos(p)*(o+10))}n.fillStyle="#ffffff",n.strokeStyle="#021618",n.lineWidth=2,n.beginPath(),n.moveTo(0,-7),n.lineTo(5,5),n.lineTo(0,3),n.lineTo(-5,5),n.closePath(),n.stroke(),n.fill(),a||(n.fillStyle="#02171bc9",n.fillRect(-51,o+16,102,15),n.fillStyle="#afffe0",n.fillText(String(Math.round(t.h%ns*360/ns+360)%360).padStart(3,"0")+"\xB0  /  "+(r/1e3).toFixed(1)+" KM",0,o+24)),n.restore()}function ud(n,e,t,i){let s=t.getContext("2d");s.setTransform(2,0,0,2,0,0),s.clearRect(0,0,200,188);let o=Math.cos(e.h),r=Math.sin(e.h),a=n.zone,c=n.hunter?.hp?n.hunter:n.mark?.hp?n.mark:n.target,l=m=>Math.hypot(m.x-e.x,m.z-e.z),h=Math.ceil(Math.max(1550,a?l(a)+a.radius:0,c?l(c)+120:0)/500)*500,u=80/h,f=m=>[(m.x-e.x)*o+(m.z-e.z)*r,(m.z-e.z)*o-(m.x-e.x)*r];Ta(s,n,e,100,94,82,h,!0),s.translate(100,94);let d=(m,M,_,y,E)=>{s.beginPath(),s.arc(m,M,_,0,2*Math.PI),s.strokeStyle=y,s.stroke(),E&&(s.fillStyle=E,s.fill())};if(s.save(),s.beginPath(),s.arc(0,0,82,0,7),s.clip(),a){let[m,M]=f(a),_=a.owner>0?"#74e5cd":a.owner<0?"#ff8067":"#ffc56c";d(u*m,u*M,u*a.radius,_,_+"16"),s.fillStyle=_,s.fillRect(u*m-3,u*M-6,6,12)}if(a?.site.hp){let[m,M]=f(a.site);s.fillStyle="#ff8469",s.fillRect(m*u-3,M*u-3,6,6)}s.restore();let g=c?.hp&&!c.lost,x=g?c:a,p=["\u673A\u5934\u671D\u4E0A\u3000 /\u3000\u5916\u5708 "+(h/1e3).toFixed(1)+" km"];if(x){let[m,M]=f(x),_=Math.round(Math.atan2(m,-M)*180/Math.PI);if(p.push((g?n.hunter===c?"\u8FFD\u5175":"\u76EE\u6807":"\u822A\u6BCD")+"\u3000"+(Math.abs(_)<3?"\u6B63\u524D\u65B9":(_<0?"\u5DE6":"\u53F3")+Math.abs(_)+"\xB0")+"\u3000"+Math.round(l(x))+" m"),g){let y=Math.round(c.y-e.y);p.push(Math.abs(y)<5?"\u4E0E\u76EE\u6807\u57FA\u672C\u540C\u9AD8":"\u76EE\u6807\u6BD4\u4F60"+(y>0?"\u9AD8":"\u4F4E")+" "+Math.abs(y)+" m")}}a&&p.push(a.present?"\u5DF2\u8FDB\u5165\u4E89\u593A\u533A":e.y>a.ceiling?"\u964D\u81F3 "+a.ceiling+" m \u4EE5\u4E0B":"\u8DDD\u6218\u533A "+Math.round(Math.max(0,l(a)-a.radius))+" m"),p.push("\u767D\u8272\u4E3A\u672C\u673A\uFF0C\u9752\u8272\u4E3A\u53CB\u673A\uFF0C\u7EA2\u8272\u4E3A\u654C\u673A\u3002"+(a?"\u77E9\u5F62\u4E3A\u822A\u6BCD\u3002":"")),i.textContent=p.join(`
`)}var ui=[{name:"A-17 \u591C\u6F6E",role:"\u591A\u7528\u9014",hp:120,turn:1,speed:1,reload:3.65,unlock:0,job:"\u6551\u63F4\u53CB\u519B",key:"saved",goal:5,brief:"\u63A8\u529B\u548C\u8F6C\u5411\u5747\u8861\u3002\u9760\u8FD1\u91D1\u8272\u83F1\u5F62\u6807\u8BB0\u7684\u8FFD\u5175\uFF0C\u6551\u4E0B\u53CB\u519B\u3002"},{name:"B-28 \u6D77\u96BC",role:"\u9AD8\u901F\u622A\u51FB",hp:140,turn:.77,speed:1.12,reload:2.95,unlock:100,job:"\u62E6\u622A\u8F70\u70B8\u673A",key:"support",goal:16,brief:"\u52A0\u901F\u8FFD\u8D76\u8F70\u70B8\u673A\uFF0C\u5BFC\u5F39\u8865\u7ED9\u66F4\u5FEB\u3002\u8F6C\u5F2F\u534A\u5F84\u5927\uFF0C\u63D0\u524D\u6536\u6CB9\u5207\u5165\u822A\u7EBF\u3002"},{name:"F-09 \u6298\u7FFC",role:"\u8FD1\u8DDD\u7F20\u6597",hp:96,turn:1.39,speed:.95,reload:4.25,unlock:320,job:"\u54AC\u5C3E\u51FB\u843D",key:"tails",goal:12,brief:"\u5C0F\u534A\u5F84\u8F6C\u5411\uFF0C\u9002\u5408\u8D34\u8EAB\u8FFD\u51FB\u3002\u673A\u4F53\u8F83\u8106\uFF0C\u7559\u597D\u6025\u95EA\u548C\u5E72\u6270\u5F39\u3002"}],H0="ninth.squadron.roster.1",dd="ninth.squadron.roster.4",pr=n=>Number.isSafeInteger(n)&&n>=0?n:0,mr=[0,100,320,750,1500,3e3,6e3],G0=["\u5B66\u5458","\u5C11\u5C09","\u4E2D\u5C09","\u4E0A\u5C09","\u5C11\u6821","\u4E2D\u6821","\u4E0A\u6821"];function fd(){let n=0,e=0,t=!0,i={raids:0,wins:0,best:0,runs:0},s=Array(9).fill(0),o=ui.map(()=>({runs:0,wins:0,progress:0,mask:0})),r=u=>!!ui[u]&&n>=ui[u].unlock,a=u=>o[u].mask===7&&o[u].progress>=ui[u].goal;try{let u=JSON.parse(localStorage.getItem(dd)??localStorage.getItem("ninth.squadron.roster.3")??localStorage.getItem("ninth.squadron.roster.2")??localStorage.getItem(H0));for(let f=0;f<9;f++){let d=pr(u?.wins?.[f]);if(!d||d>6e4)break;s[f]=d}for(let f in i)i[f]=pr(u?.zone?.[f]);n=pr(u?.xp),r(pr(u?.current))&&(e=pr(u?.current)),o.forEach((f,d)=>{for(let g in f)f[g]=pr(u?.stats?.[d]?.[g]);f.mask&=7})}catch{t=!1}function c(){try{localStorage.setItem(dd,JSON.stringify({xp:n,current:e,stats:o,wins:s,zone:i}))}catch{t=!1}}function l(){let u=mr.filter(f=>n>=f).length-1;return{title:G0[u],next:mr[u+1],fraction:u===mr.length-1?1:(n-mr[u])/(mr[u+1]-mr[u])}}function h(u){if(!u.over||u.promoted)return;if(u.promoted=!0,u.zone){i.runs++,i.best=Math.max(i.best,Math.floor(u.zone.held));let y=u.zone.site?.hp===0;y&&u.success&&i.raids++;let E=y||u.kills>0||u.zone.captures>0;u.success&&E&&i.wins++,u.xp=E?(y?20:0)+Math.min(60,u.kills*4)+Math.min(40,u.zone.captures*10)+(u.success?80:0):0,n+=u.xp,u.promotion="\u529F\u52CB +"+u.xp+"\u3000\u7D2F\u8BA1 "+i.wins+" \u80DC\u3000\u6700\u4F73\u9A7B\u5B88 "+i.best+" \u79D2",y&&u.success&&(u.promotion+=i.raids===3?"\u3000\u25C6 \u83B7\u5F97\u7834\u7F51\u5148\u950B":"\u3000\u7834\u7F51\u593A\u80DC "+i.raids);for(let T of ui)n-u.xp<T.unlock&&n>=T.unlock&&(u.promotion+="\u3000\u89E3\u9501 "+T.name);c(),t||(u.promotion+="\uFF08\u4EC5\u672C\u6B21\u6709\u6548\uFF09");return}if(u.rival){let y=u.rival.id;if(u.promotion="\u672C\u573A\u672A\u53D6\u5F97\u80DC\u5229",!u.success||!Number.isInteger(y)||y<0||y>=9||y&&!s[y-1])return;let E=Math.max(1,Math.min(6e4,Math.round((u.endAt-.86)*1e3))),T=s[y];u.xp=T?0:40,n+=u.xp,s[y]=T?Math.min(T,E):E,u.promotion=(T?T>E?"\u5237\u65B0\u7EAA\u5F55":"\u5DF2\u5B8C\u6210":"\u9996\u80DC +40 \u529F\u52CB")+"\u3000\u6700\u4F73 "+(s[y]/1e3).toFixed(2)+" \u79D2";for(let A of ui)n-u.xp<A.unlock&&n>=A.unlock&&(u.promotion+="\u3000\u89E3\u9501 "+A.name);s.every(Boolean)&&(u.promotion+="\u3000\u4E5D\u6218\u5168\u80DC \xB7 \u6D77\u5CE1\u738B\u724C"),c(),t||(u.promotion+="\uFF08\u4EC5\u672C\u6B21\u6709\u6548\uFF09");return}let f=e,d=o[f],g=ui[f],x=n,p=l().title,m=a(f);d.runs++,d.progress+=u[g.key]||0,u.success&&(d.wins++,d.mask|=1<<u.op);let M=u.tails+u.counters+u.saved+u.support;u.xp=(u.extra||0)+(u.success?80:0)+Math.min(60,u.kills*4)+Math.min(60,M*10),n+=u.xp;let _=ui.filter(y=>x<y.unlock&&n>=y.unlock).map(y=>"\u89E3\u9501 "+y.name);p!==l().title&&_.unshift("\u664B\u5347"+l().title),!m&&a(f)&&_.push("\u83B7\u5F97\u4E13\u7CBE\u91D1\u7FFC"),u.promotion=g.name+"\u3000\u529F\u52CB +"+u.xp+"\u3000"+_.join(" \xB7 "),c()}return{zone:i,wins:s,stats:o,available:r,mastered:a,grade:l,finish:h,get xp(){return n},get local(){return t},get current(){return e},select(u){return!Number.isInteger(u)||!r(u)?!1:(e=u,c(),!0)}}}var Dt=[...ui,{name:"X-31 \u661F\u96BC",role:"\u5F3A\u5316\u622A\u51FB",hp:152,turn:1.45,speed:1.16,reload:2.55,brief:"\u53CC\u5782\u5C3E\uFF0C\u5FEB\u901F\u8865\u5F39\u3002\u5229\u7528\u52A0\u901F\u5207\u8FDB\u4FA7\u540E\u65B9\uFF0C\u907F\u514D\u51B2\u8FC7\u76EE\u6807\u3002"},{name:"R-12 \u71D5\u9E25",role:"\u9884\u5907\u8F7B\u578B",hp:92,turn:1.02,speed:.94,reload:4.5,brief:"\u8010\u4E45\u8F83\u4F4E\uFF0C\u8865\u5F39\u6162\u3002\u5C3D\u91CF\u8DDF\u961F\uFF0C\u9047\u5230\u8FFD\u5175\u6309 1 \u547C\u53EB\u63A9\u62A4\u3002"}],pd="ninth.sector.rotation.1",Bl=n=>Number.isInteger(n)&&n>=0&&n<10;function md(n,e){let t=[];for(let i=0;i<10;i++)for(let s=0;s<10;s++)i!==s&&(n&&(10+s-n.low<5||10+i-n.high>14)||t.push({high:i,low:s,index:0}));return t[Math.floor(e()*t.length)]}function gd(n=Math.random){let e,t=!0;try{e=JSON.parse(localStorage.getItem(pd))}catch{t=!1}function i(){try{localStorage.setItem(pd,JSON.stringify(e))}catch{t=!1}}return(!Bl(e?.index)||!Bl(e.high)||!Bl(e.low)||e.high===e.low)&&(e=md(null,n),i()),{get local(){return t},get position(){return e.index+1},peek(s){return e.index===e.high?3:e.index===e.low?4:s},commit(){++e.index===10&&(e=md(e,n)),i()}}}var Vl=n=>Math.max(0,Math.min(1,n)),xd=n=>Vl(n)**2*(3-2*Vl(n));function yd(n,e){let i=.5*(1.225*Math.exp(-Math.max(n.y,0)/8500))*n.v*n.v,s=i*154/181485,o=Math.max(.22,Math.cos(n.pitch))/Math.cos(n.roll),r=Math.min(2.4,Math.max(-.7,n.pr*n.v*.048)),a=Math.max(.08,o+r),c=Math.min(1.18,a/Math.max(.001,s)),l=(c-.05)/4.5;n.alpha+=(l-n.alpha)*-Math.expm1(-6*e),n.lift=s*Math.max(0,.05+4.5*n.alpha),n.q=i,n.authority=Vl(1.18*s/o);let h=.088*s*Math.max(0,c*c-(1/s)**2)*9.81;n.drag=h+i*154/18500*.0048*Math.sin(n.roll)**2;let u=.73+.21*n.sea+.24*n.cloud,f=i*(.19+.44*c)*Math.max(0,n.lift-1.02),d=xd((f*u-1350)/4750)*xd((n.v-100)/75);n.vapor+=(d-n.vapor)*-Math.expm1(-e*(d>n.vapor?6.8:3.7))}var vd=n=>Math.min(1,Math.max(0,n)),Aa=n=>vd(n)**2*(3-2*vd(n));function _d({data:n,width:e},t={shift:0,cover:0}){function i(s,o,r){s=(s-Math.floor(s))*e-.5,o=(o-Math.floor(o))*e-.5,r=(r-Math.floor(r))*e-.5;let a=Math.floor(s),c=Math.floor(o),l=Math.floor(r),h=0;for(let u=0;u<2;u++)for(let f=0;f<2;f++){let d=((l+u+e)%e*e+(c+f+e)%e)*e;h+=((1-(s-a))*n[d+(a+e)%e]+(s-a)*n[d+(a+1)%e])*(f?o-c:1-(o-c))*(u?r-l:1-(r-l))}return h/255}return s=>{let o=s.y-t.shift;if(o<=182||o>=447)return 0;let r=(s.x-s.time*3.2)*72e-5,a=o*.00168,c=(s.z-s.time*1.2)*81e-5,l=i(r*.49+.34,a*.49+.04,c*.49+.72),h=Math.min(447,327+(l-.46)*390),u=Aa((o-182)/41)*(1-Aa((o-h+68)/(Math.min(447,h+49)-h+68))),f=i(r,a,c)+.36*(i(r*3.74,a*3.74,c*3.74)-.5)+.16*(i(r*10.2,a*10.2,c*10.2)-.5);return u*Aa((f+t.cover+.49*(l-.5)-.21*(1-u)-.37)/.24)}}function Md(n,e,t,i){let s=n.x-3.2*n.time,o=n.z-1.2*n.time,r=n.y,a=Math.min(2.4,(n.v/145)**1.55),c=Aa((44-r+t)/39),l=.042*s+.058*o+.026*r,h=.083*s-.029*o+.072*r,u=.011*s+.017*o+.019*r,f=.47*Math.sin(l)+.23*Math.sin(h)+.5*Math.sin(u),d=.41*Math.cos(h)+.24*Math.sin(1.8*l-h)+.58*Math.cos(u+.7),g=a*(c*4.4+i*8.8),x=(n.wind||0)*Math.cos(n.h)*(3.6+2.1*Math.sin(.005*o+.37*n.time)+1.5*Math.sin(.02*s-.7*n.time)),p=1/Math.cos(n.roll),m=Math.max(0,p-1.45)*a;n.cloud=i,n.sea=c,n.upAccel=g*f+c*a*(1.2+.8*t)+m*1.8*d-.85*(p-1)+.72*(n.trim-1),n.up+=(n.upAccel-1.55*n.up)*e,n.slip+=(g*.72*d-1.25*n.slip+x)*e,n.torque=g*.137*d+m*.72*f+x*.105,n.trim+=(p-n.trim)*-Math.expm1(-.85*e),n.load+=(Math.min(5,n.lift)+n.upAccel/9.81-n.load)*-Math.expm1(-4*e)}var Te=(n,e,t)=>Math.max(e,Math.min(t,n)),Xe=n=>Math.atan2(Math.sin(n),Math.cos(n)),Lt=(n,e,t,i)=>n+(e-n)*-Math.expm1(-t*i);function Sd(){return{alpha:.04,q:0,lift:1,authority:1,drag:0,vapor:0,up:0,slip:0,upAccel:0,torque:0,trim:1,load:1,cloud:0,sea:0,x:-218,y:116,z:399,h:.23,pitch:0,roll:0,rr:0,pr:0,yaw:0,v:92,throttle:.34,boost:0,elevator:0,aileron:0,brake:0,rudder:0,time:0,distance:0,warning:""}}function Ss(n,e){let t=Yt(n,e);return t>0?t+24:0}function wd(n,e,t,i=0,s=0){Md(n,t,i,s),yd(n,t),n.up-=9.81*(1-n.authority)*t,n.time+=t,n.throttle=Te(n.throttle+e.gas*t*.46,0,1),n.boost=Lt(n.boost,+e.boost,e.boost?1.7:2.5,t),n.elevator=Lt(n.elevator,Te(e.pitch-.27*n.pr+.14*Math.abs(n.roll),-1,1),11,t),n.aileron=Lt(n.aileron,Te(1.32*e.bank-.83*n.roll+.11*n.rr,-1,1),14,t),n.rudder=Lt(n.rudder,e.rudder,9,t),n.brake=Lt(n.brake,e.gas<0&&!e.boost?1:0,6,t);let o=(57+103*n.throttle+n.boost*(214-103*n.throttle))*(Dt[n.type]?.speed||1)*(n.hp<35?.83:1);n.v=Te(Lt(n.v,o,o<n.v&&n.brake<.05&&n.v>110?.52:.78,t)-t*(12*Math.sin(n.pitch)+n.drag+(3.48+Math.max(0,n.v-100)*.054)*n.roll**2+6*n.brake),51,280);let r=e.bank,a=e.arcade?1.03:1.13,c=e.arcade?54*e.response:19,l=e.arcade?13*Math.sqrt(e.response):6.8;n.rr+=((r*a-n.roll)*c-n.rr*l+n.torque)*t,n.roll=Te(n.roll+t*n.rr,-1.23,1.23);let h=e.arcade?r*W0(n.v,n.turn):Te((n.turn||1)*11.3*n.authority*Math.tan(n.roll)/n.v,-.72,.72);n.yaw=Lt(n.yaw,h+e.rudder*.205,e.arcade?(r?6:9)*e.response:3.65,t),n.h=Xe(n.h+n.yaw*t);let u=e.pitch,f=Math.abs(u)>.012?u*(.86-98e-5*n.v):Te(-n.pitch*1.15,-.45,.45);e.arcade&&(f=e.vertical),n.pr=Lt(n.pr,f+(e.arcade?.005:.015)*n.upAccel,e.arcade?9*e.response:3.8,t),n.pitch=Te(n.pitch+n.pr*t,-1.14,1.28);let d=7+10.8*Math.abs(Math.sin(n.roll))+i,g=d,x=-1.14,p=Math.sin(n.h),m=-Math.cos(n.h);for(let E=0;E<=2.01;E+=.1){let T=n.v*E*Math.cos(n.pitch),A=Ss(n.x+p*T,n.z+m*T);if(E>0&&A<=d)continue;let b=Math.max(d,A),w=Math.atan2(b-n.y,Math.max(1,n.v*(E+.28)))-.015*E;w>x&&(x=w,g=b),E===0&&(d=b)}let M=n.y-d;x=Math.max(x,-Math.sqrt(Math.max(0,1.7*M/n.v))),n.warning="",n.pitch<x&&x>-.96&&((u<-.03||n.pitch<-.08||x>.015)&&(n.warning=g>22?"\u5730\u5F62\u907F\u8BA9":"\u4F4E\u7A7A\u4FDD\u62A4"),n.pitch=Lt(n.pitch,x,12,t),n.pr=Math.max(n.pr,-.015));let _=n.v*t,y=Math.cos(n.pitch)*_;n.x+=p*y-m*n.slip*t,n.z+=m*y+p*n.slip*t,n.y+=Math.sin(n.pitch)*_+n.up*t,n.distance+=_,d=Math.max(d,Ss(n.x,n.z)),n.y<d&&(n.y=d,n.up=Math.max(0,n.up),n.pitch=Math.max(n.pitch,0),n.pr=Math.max(n.pr,0))}function W0(n,e=1){return Te(.73-Math.abs(n-108)*.00175,.44,.73)*Math.sqrt(e)}var lo=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),Ea=(n,e)=>Xe(Math.atan2(e.x-n.x,n.z-e.z)-n.h),Td=(n,e)=>lo(n,e)+260*Math.abs(Ea(n,e))-(n.rescued?350:0);function Hl(n,e){if(n.rival)return{reason:"\u738B\u724C\u5BF9\u51B3\u4EC5\u9650\u5355\u673A"};if(n.respawn||!e.hp)return{reason:"\u7B49\u5F85\u91CD\u65B0\u51FA\u51FB"};if(n.task)return{recall:!0};if(n.radio>n.time)return{reason:"\u50DA\u673A\u5F52\u961F\u4E2D\uFF0C\u5269\u4F59 "+Math.ceil(n.radio-n.time)+" s"};let t=!!n.hunter?.hp,i=t?n.hunter:n.mark||n.target;if(!i?.team||!i.hp||i.kind!=="jet"||i.lost||lo(e,i)>1600)return{reason:i?.hp&&i.team&&i.kind==="jet"&&!i.lost?"\u63A5\u8FD1\u76EE\u6807\u81F3 1,600 m \u5185":"\u9700\u8981\u53EF\u89C1\u7684\u654C\u65B9\u6218\u6597\u673A"};let s=null;for(let o of n.bots)o.team||!o.hp||o.distress||o.leave<n.time+3||lo(o,i)>1800||(!s||Td(o,i)<Td(s,i))&&(s=o);return s?{wing:s,t:i,defend:t}:{reason:"\u6682\u65E0\u53EF\u7528\u50DA\u673A\u9760\u8FD1\u76EE\u6807"}}function Ad(n,e,t){let{reason:i,recall:s,wing:o,t:r,defend:a}=Hl(n,e);if(i){t(n,i);return}if(s){n.task=null,t(n,"\u50DA\u673A\u64A4\u56DE \xB7 \u6062\u590D\u7F16\u961F");return}n.task={wing:o.id,enemy:r.id,defend:a,until:n.time+8,ready:n.time+.32,name:o.rescued?"\u63F4\u673A":o.side<0?"\u4E8C\u53F7\u673A":"\u4E09\u53F7\u673A"},n.lastWing=o.id,n.radio=n.time+13,n.calls++,t(n,n.task.name+(a?" \xB7 \u6B63\u5728\u56DE\u9632":" \xB7 \u6B63\u5728\u5939\u51FB"))}function Ed(n,e,t){let i=n.task;if(!i)return;let s=n.bots.find(r=>r.id===i.wing&&r.hp),o=n.bots.find(r=>r.id===i.enemy&&r.hp);if(!s||!o||!e.hp||n.time>i.until||lo(s,o)>2100){n.task=null,e.hp&&o&&t(n,"\u50DA\u673A\u672A\u80FD\u63A5\u654C \xB7 \u5DF2\u8FD4\u822A");return}o.lost?(i.obscured??=n.time,n.time-i.obscured>1.3&&(n.task=null,t(n,"\u76EE\u6807\u4E22\u5931 \xB7 \u50DA\u673A\u8FD4\u822A"))):delete i.obscured}function bd(n,e,t,i,s){let o=n.task,r=lo(e,t),a=Te(r/500,.18,1.2),c=o.defend?0:e.side*Math.min(105,r*.18),l=t.x+Math.sin(t.h)*a*t.v+c*Math.cos(t.h),h=t.z-Math.cos(t.h)*a*t.v+c*Math.sin(t.h),u=Ea(e,{x:l,z:h}),f=t.y+Te(r*.065,9,65),d=Math.abs(u)>1.25?88:Te(t.v+(r-220)*.52,85,218);e.v=Lt(e.v,d,2.1,i);let g=Math.hypot(Ea(e,t),Math.atan2(t.y-e.y,Math.hypot(t.x-e.x,t.z-e.z))-e.pitch);return(!e.gun||e.gun<=0)&&r<760&&g<.24&&!t.lost&&$t(e,t)&&(s(e,t),e.gun=.34,o.shots=(o.shots||0)+1,o.shots>=2&&(t.peel=n.time+(o.defend?2.7:1.75),t.peelSide=Ea(t,e)>0?-1:1,t.assist=n.time+6,t.commit=0,n.breaks++,n.task=null)),{desired:u*1.8,limit:1.08,alt:f}}var Gl=205;function Rd(n,e,t,i,s){let o=n.target,r=n.lead;if(t.proximity=0,i>0&&o?.hp&&o.team&&!o.lost&&o.kind==="jet"&&r&&!e.warning&&!n.dash&&!n.zone?.site.selected){let a=Math.hypot(r.x-e.x,r.z-e.z);if(a>55&&a<1e3){let c=Xe(Math.atan2(r.x-e.x,e.z-r.z)-e.h),l=Math.atan2(r.y-e.y,a)-e.pitch;t.proximity=Te((.12-Math.hypot(c,l))/.092,0,1),t.verticalError=l,t.horizontalError=c}}t.precision=(s?.46:1)*(1-t.proximity*i*.67)}function Cd(n,e,t,i,s,o,r){let a=t.target;if(n.correction=0,!n.proximity||!a||t.mark!==a||i.mark||i.priority||i.cycle||i.skim||i.bank||i.rudder||Math.abs(n.horizontalError)>.048||Math.abs(n.verticalError)>.06){n.trimLeft=0;return}let c=n.verticalError+e.pitch-n.p;if(o){n.trimLeft=o*c>0?.32:0,n.trimId=a.id,n.trimDir=Math.sign(o),n.allowance=r*.014;return}if(n.trimId!==a.id||!(n.trimLeft>0)||n.trimDir*c<=0){n.trimLeft=0;return}n.trimLeft-=s;let l=Math.min(n.allowance,r*Math.abs(c)*s*2.8);n.allowance-=l,n.p+=n.trimDir*l,n.correction=l}var X0={KeyW:"\u52A0\u901F",KeyS:"\u51CF\u901F",KeyQ:"\u4FEF\u51B2",KeyE:"\u62AC\u5934",KeyA:"\u5DE6\u8F6C",KeyD:"\u53F3\u8F6C",KeyF:"\u56DE\u5E73",ShiftLeft:"\u52A0\u529B",KeyH:"\u673A\u70AE",KeyJ:"\u5BFC\u5F39",KeyC:"\u70ED\u8BF1\u5F39",Space:"\u6025\u95EA",Tab:"\u76EF\u654C",KeyR:"\u6362\u654C",KeyB:"\u5F52\u961F",KeyT:"\u76F8\u4F4D",Digit1:"\u50DA\u673A",Digit2:"\u5BF9\u5730",Digit3:"\u4EFB\u52A1\u76EE\u6807",KeyU:"\u50DA\u673A\u89C6\u89D2",KeyY:"\u89C2\u5BDF\u6B8B\u9AB8",Digit4:"\u4E13\u6CE8"},q0=n=>({ShiftLeft:"Shift",Space:"\u7A7A\u683C",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Comma:",",Period:"."})[n]||n.replace(/^Key|^Digit/,""),Y0=/^(Key[GOPIMNVLK]|Slash|Enter|Escape|ShiftRight)$/,Id=n=>typeof n=="string"&&!Y0.test(n)&&/^(Key[A-Z]|Digit[0-9]|Space|Tab|ShiftLeft|Arrow(Up|Left|Down|Right)|Comma|Period)$/.test(n);function Pd(n,e,t){let i=n("#bindList"),s=n("#bindNote"),o={},r={},a,c,l,h=!0,u=M=>q0(o[M]||M);function f(){a=c=null,r={...X0},e()&&Object.assign(r,{KeyQ:"\u5DE6\u8235",KeyE:"\u53F3\u8235"}),e()===1&&Object.assign(r,{KeyW:"\u62AC\u5934",KeyS:"\u4FEF\u51B2",KeyX:"\u52A0\u901F",KeyZ:"\u51CF\u901F"}),e()===2&&Object.assign(r,{ArrowUp:"\u62AC\u5934",ArrowDown:"\u4FEF\u51B2"}),l="ninth.controls.1."+e(),o=Object.fromEntries(Object.keys(r).map(M=>[M,M]));try{let M=JSON.parse(localStorage.getItem(l)),_=Object.keys(r).map(y=>M?.[y]);if(M&&!M.Digit4&&(_[Object.keys(r).indexOf("Digit4")]=["Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","Period","Comma"].find(y=>!_.includes(y))),_.every(Id)&&new Set(_).size===_.length)for(let y in r)o[y]=M[y]}catch{h=!1}d()}function d(M){s.textContent=M||(h?"\u70B9\u9009\u52A8\u4F5C\u518D\u6309\u65B0\u952E\uFF0CEsc \u53D6\u6D88\u3002":"\u4EC5\u672C\u6B21\u4F1A\u8BDD\u6709\u6548"),n("#exchange").hidden=!c,i.innerHTML=Object.entries(r).map(([_,y])=>`<button data-bind="${_}" aria-pressed="${_===a}">${y}<kbd>${_===a?"\u2026":u(_)}</kbd></button>`).join("")}function g(){try{localStorage.setItem(l,JSON.stringify(o))}catch{h=!1}a=c=null,d(h?"\u5DF2\u4FDD\u5B58\u672C\u5957\u952E\u4F4D":"\u4EC5\u672C\u6B21\u4F1A\u8BDD\u6709\u6548"),t()}i.onclick=M=>{let _=M.target.closest("[data-bind]");_&&(c=null,a=_.dataset.bind,d("\u6B63\u5728\u8BBE\u7F6E\u300C"+r[a]+"\u300D \xB7 Esc \u53D6\u6D88"))},n("#resetKeys").onclick=()=>{for(let M in r)o[M]=M;g()},n("#exchange").onclick=()=>{c&&([o[a],o[c]]=[o[c],o[a]],g())};function x(M){if(!a)return!1;if(M.preventDefault(),M.repeat)return!0;if(c=null,M.code==="Escape")return a=null,d(),!0;if(!Id(M.code))return d("\u8BE5\u952E\u4FDD\u7559\u7ED9\u754C\u9762\u6216\u7CFB\u7EDF\uFF0C\u8BF7\u6362\u4E00\u4E2A\u952E"),!0;let _=Object.keys(o).find(y=>o[y]===M.code);return _&&_!==a?(c=_,d(u(_)+" \u5DF2\u7528\u4E8E\u300C"+r[_]+"\u300D"),!0):(o[a]=M.code,g(),!0)}function p(M){for(let _ in o)if(o[_]===M)return _;return M in o?"":M}function m(M){return typeof M!="string"?M:M.replace(/空格|\b(Tab|Shift|[ABCDEFHJQRSTUWXYZ])\b|[123](?=  (?:标记|解除)| (?:呼叫|请求|召回|打击|返回|回防))/g,_=>_==="Z"&&e()!==1?u("KeyS"):u(_==="\u7A7A\u683C"?"Space":_==="Shift"?"ShiftLeft":_==="Tab"?_:Number(_)?"Digit"+_:"Key"+_))}return f(),{hint:m,key:u,read:f,capture:x,translate:p,cancel(){a&&(a=c=null,d())}}}var Ec="174";var vf=0,Dh=1,_f=2;var Uh=1,Mf=2,_i=3,ri=0,vn=1,Ft=2,Xi=0,Cs=1,Gs=2,Nh=3,zh=4,Sf=5,hs=100,wf=101,Tf=102,Af=103,Ef=104,bf=200,Rf=201,Cf=202,If=203,tc=204,nc=205,Pf=206,Lf=207,Df=208,Uf=209,Nf=210,zf=211,Ff=212,kf=213,Of=214,bc=0,Rc=1,Cc=2,Is=3,Ic=4,Pc=5,Lc=6,Dc=7,Uc=0,Bf=1,Vf=2,qi=0,Hf=1,Gf=2,Wf=3,Xf=4,qf=5,Yf=6,Kf=7,yh="attached",Zf="detached",Fh=300,Ws=301,Xs=302,Xr=303,Nc=304,ea=306,un=1e3,fi=1001,Pr=1002,nn=1003,zc=1004;var qs=1005;var zt=1006,qr=1007;var on=1008;var Mi=1009,kh=1010,Oh=1011,Yr=1012,Fc=1013,fs=1014,qn=1015,Kr=1016,kc=1017,Oc=1018,Ys=1020,Bh=35902,Vh=1021,Hh=1022,kn=1023,Gh=1024,Wh=1025,Rs=1026,Ps=1027,ps=1028,Bc=1029,Xh=1030,Vc=1031;var Hc=1033,ta=33776,na=33777,ia=33778,sa=33779,Gc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Kc=37492,Zc=37496,jc=37808,Jc=37809,$c=37810,Qc=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,cl=37820,ll=37821,ra=36492,hl=36494,ul=36495,qh=36283,dl=36284,fl=36285,pl=36286;var Ls=2300,Ds=2301,ec=2302,vh=2400,_h=2401,Mh=2402,jf=2500;var Yh=0,oa=1,Zr=2,Jf=3200,$f=3201;var ml=0,Qf=1,Yi="",Ut="srgb",sn="srgb-linear",wo="linear",vt="srgb";var bs=7680;var Sh=519,ep=512,tp=513,np=514,Kh=515,ip=516,sp=517,rp=518,op=519,ic=35044,ms=35048;var Zh="300 es",pi=2e3,To=2001;var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=1234567,vo=Math.PI/180,Us=180/Math.PI;function Vn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function jh(n,e){return(n%e+e)%e}function K0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Z0(n,e,t){return n!==e?(t-n)/(e-n):0}function _o(n,e,t){return(1-t)*n+t*e}function j0(n,e,t,i){return _o(n,e,1-Math.exp(-t*i))}function J0(n,e=1){return e-Math.abs(jh(n,e*2)-e)}function $0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Q0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function eg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tg(n,e){return n+Math.random()*(e-n)}function ng(n){return n*(.5-Math.random())}function ig(n){n!==void 0&&(Ld=n);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sg(n){return n*vo}function rg(n){return n*Us}function og(n){return(n&n-1)===0&&n!==0}function ag(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lg(n,e,t,i,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+i)/2),h=r((e+i)/2),u=o((e-i)/2),f=r((e-i)/2),d=o((i-e)/2),g=r((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ks={DEG2RAD:vo,RAD2DEG:Us,generateUUID:Vn,clamp:at,euclideanModulo:jh,mapLinear:K0,inverseLerp:Z0,lerp:_o,damp:j0,pingpong:J0,smoothstep:$0,smootherstep:Q0,randInt:eg,randFloat:tg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:og,ceilPowerOfTwo:ag,floorPowerOfTwo:cg,setQuaternionFromProperEuler:lg,normalize:yt,denormalize:si},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,s,o,r,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,c,l)}set(e,t,i,s,o,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],M=s[1],_=s[4],y=s[7],E=s[2],T=s[5],A=s[8];return o[0]=r*x+a*M+c*E,o[3]=r*p+a*_+c*T,o[6]=r*m+a*y+c*A,o[1]=l*x+h*M+u*E,o[4]=l*p+h*_+u*T,o[7]=l*m+h*y+u*A,o[2]=f*x+d*M+g*E,o[5]=f*p+d*_+g*T,o[8]=f*m+d*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-i*o*h+i*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*r-a*l,f=a*c-h*o,d=l*o-r*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*r)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*o-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(r*t-i*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Qe;function Jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=Lr("canvas");return n.style.display="block",n}var Dd={};function gs(n){n in Dd||(Dd[n]=!0,console.warn(n))}function cp(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function lp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ud=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hg(){let n={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===vt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===vt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?wo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sn]:{primaries:e,whitePoint:i,transfer:wo,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var pt=hg();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,sc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gr===void 0&&(gr=Lr("canvas")),gr.width=e.width,gr.height=e.height;let i=gr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Di(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ug=0,Dr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Xl(s[r].image)):o.push(Xl(s[r]))}else o=Xl(s);i.url=o}return t||(e.images[this.uuid]=i),i}};function Xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dg=0,Kt=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fi,s=fi,o=zt,r=on,a=kn,c=Mi,l=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Vn(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Fh;Kt.DEFAULT_ANISOTROPY=1;var it=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,E=(m+1)/2,T=(h+f)/4,A=(u+x)/4,b=(g+p)/4;return _>y&&_>E?_<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(_),s=T/i,o=A/i):y>E?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=T/s,o=b/s):E<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),i=A/o,s=b/o),this.set(i,s,o,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Ni{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new Kt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ao=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ur=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=o[r+0],d=o[r+1],g=o[r+2],x=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let p=1-a,m=c*f+l*d+h*g+u*x,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let E=Math.sqrt(_),T=Math.atan2(E,m*M);p=Math.sin(p*T)/E,a=Math.sin(a*T)/E}let y=a*M;if(c=c*p+f*y,l=l*p+d*y,h=h*p+g*y,u=u*p+x*y,p===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=o[r],f=o[r+1],d=o[r+2],g=o[r+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(o/2),f=c(i/2),d=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-i*l,this._z=o*h+r*l+i*c-s*a,this._w=r*h-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+i*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=r*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*i),h=2*(a*t-o*s),u=2*(o*i-r*t);return this.x=t+c*l+r*u-a*h,this.y=i+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new F,zd=new Hn,Nn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ti):ti.fromBufferAttribute(o,r),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),Ra.subVectors(this.max,ho),xr.subVectors(e.a,ho),yr.subVectors(e.b,ho),vr.subVectors(e.c,ho),is.subVectors(yr,xr),ss.subVectors(vr,yr),ws.subVectors(xr,vr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-ws.z,ws.y,is.z,0,-is.x,ss.z,0,-ss.x,ws.z,0,-ws.x,-is.y,is.x,0,-ss.y,ss.x,0,-ws.y,ws.x,0];return!Yl(t,xr,yr,vr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,xr,yr,vr,Ra))?!1:(Ca.crossVectors(is,ss),t=[Ca.x,Ca.y,Ca.z],Yl(t,xr,yr,vr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ei=[new F,new F,new F,new F,new F,new F,new F,new F],ti=new F,ba=new Nn,xr=new F,yr=new F,vr=new F,is=new F,ss=new F,ws=new F,ho=new F,Ra=new F,Ca=new F,Ts=new F;function Yl(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Ts.fromArray(n,o);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var fg=new Nn,uo=new F,Kl=new F,En=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fg.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(uo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(Kl)),this.expandByPoint(uo.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new F,Zl=new F,Ia=new F,rs=new F,jl=new F,Pa=new F,Jl=new F,Ns=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zl.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(Zl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Ia),a=rs.dot(this.direction),c=-rs.dot(Ia),l=rs.lengthSq(),h=Math.abs(1-r*r),u,f,d,g;if(h>0)if(u=r*c-a,f=r*a-c,g=o*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+r*f+2*a)+f*(r*u+f+2*c)+l}else f=o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f=-o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zl).addScaledVector(Ia,f),d}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(o=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(o=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,s,o){jl.subVectors(t,e),Pa.subVectors(i,e),Jl.crossVectors(jl,Pa);let r=this.direction.dot(Jl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;rs.subVectors(this.origin,e);let c=a*this.direction.dot(Pa.crossVectors(rs,Pa));if(c<0)return null;let l=a*this.direction.dot(jl.cross(rs));if(l<0||c+l>r)return null;let h=-a*rs.dot(Jl);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(e,t,i,s,o,r,a,c,l,h,u,f,d,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,c,l,h,u,f,d,g,x,p)}set(e,t,i,s,o,r,a,c,l,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),o=1/_r.setFromMatrixColumn(e,1).length(),r=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let f=r*h,d=r*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=r*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=r*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-r*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=r*h,t[9]=x-f*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let f=r*h,d=r*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let f=r*c,d=r*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=r*c,d=r*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=r*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pg,e,mg)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),os.crossVectors(i,Dn),os.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),os.crossVectors(i,Dn)),os.normalize(),La.crossVectors(Dn,os),s[0]=os.x,s[4]=La.x,s[8]=Dn.x,s[1]=os.y,s[5]=La.y,s[9]=Dn.y,s[2]=os.z,s[6]=La.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],_=i[7],y=i[11],E=i[15],T=s[0],A=s[4],b=s[8],w=s[12],S=s[1],U=s[5],B=s[9],H=s[13],V=s[2],Q=s[6],K=s[10],P=s[14],N=s[3],z=s[7],Y=s[11],te=s[15];return o[0]=r*T+a*S+c*V+l*N,o[4]=r*A+a*U+c*Q+l*z,o[8]=r*b+a*B+c*K+l*Y,o[12]=r*w+a*H+c*P+l*te,o[1]=h*T+u*S+f*V+d*N,o[5]=h*A+u*U+f*Q+d*z,o[9]=h*b+u*B+f*K+d*Y,o[13]=h*w+u*H+f*P+d*te,o[2]=g*T+x*S+p*V+m*N,o[6]=g*A+x*U+p*Q+m*z,o[10]=g*b+x*B+p*K+m*Y,o[14]=g*w+x*H+p*P+m*te,o[3]=M*T+_*S+y*V+E*N,o[7]=M*A+_*U+y*Q+E*z,o[11]=M*b+_*B+y*K+E*Y,o[15]=M*w+_*H+y*P+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+o*c*u-s*l*u-o*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+o*r*f-s*r*d+s*l*h-o*c*h)+p*(+t*l*u-t*a*d-o*r*u+i*r*d+o*a*h-i*l*h)+m*(-s*a*h-t*c*u+t*a*f+s*r*u-i*r*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],M=u*p*l-x*f*l+x*c*d-a*p*d-u*c*m+a*f*m,_=g*f*l-h*p*l-g*c*d+r*p*d+h*c*m-r*f*m,y=h*x*l-g*u*l+g*a*d-r*x*d-h*a*m+r*u*m,E=g*u*c-h*x*c-g*a*f+r*x*f+h*a*p-r*u*p,T=t*M+i*_+s*y+o*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=M*A,e[1]=(x*f*o-u*p*o-x*s*d+i*p*d+u*s*m-i*f*m)*A,e[2]=(a*p*o-x*c*o+x*s*l-i*p*l-a*s*m+i*c*m)*A,e[3]=(u*c*o-a*f*o-u*s*l+i*f*l+a*s*d-i*c*d)*A,e[4]=_*A,e[5]=(h*p*o-g*f*o+g*s*d-t*p*d-h*s*m+t*f*m)*A,e[6]=(g*c*o-r*p*o-g*s*l+t*p*l+r*s*m-t*c*m)*A,e[7]=(r*f*o-h*c*o+h*s*l-t*f*l-r*s*d+t*c*d)*A,e[8]=y*A,e[9]=(g*u*o-h*x*o-g*i*d+t*x*d+h*i*m-t*u*m)*A,e[10]=(r*x*o-g*a*o+g*i*l-t*x*l-r*i*m+t*a*m)*A,e[11]=(h*a*o-r*u*o-h*i*l+t*u*l+r*i*d-t*a*d)*A,e[12]=E*A,e[13]=(h*x*s-g*u*s+g*i*f-t*x*f-h*i*p+t*u*p)*A,e[14]=(g*a*s-r*x*s-g*i*c+t*x*c+r*i*p-t*a*p)*A,e[15]=(r*u*s-h*a*s+h*i*c-t*u*c-r*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,c=e.z,l=o*r,h=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,h=r+r,u=a+a,f=o*l,d=o*h,g=o*u,x=r*h,p=r*u,m=a*u,M=c*l,_=c*h,y=c*u,E=i.x,T=i.y,A=i.z;return s[0]=(1-(x+m))*E,s[1]=(d+y)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+m))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(g+_)*A,s[9]=(p-M)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,o=_r.set(s[0],s[1],s[2]).length(),r=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let l=1/o,h=1/r,u=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),i.x=o,i.y=r,i.z=a,this}makePerspective(e,t,i,s,o,r,a=pi){let c=this.elements,l=2*o/(t-e),h=2*o/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(a===pi)d=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===To)d=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=pi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(r-o),f=(t+e)*l,d=(i+s)*h,g,x;if(a===pi)g=(r+o)*u,x=-2*u;else if(a===To)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_r=new F,ni=new je,pg=new F(0,0,0),mg=new F(1,1,1),os=new F,La=new F,Dn=new F,Fd=new je,kd=new Hn,Gn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gg=0,Od=new F,Mr=new Hn,Ri=new je,Da=new F,fo=new F,xg=new F,yg=new Hn,Bd=new F(1,0,0),Vd=new F(0,1,0),Hd=new F(0,0,1),Gd={type:"added"},vg={type:"removed"},Sr={type:"childadded",child:null},$l={type:"childremoved",child:null},St=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Gn,i=new Hn,s=new F(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Hd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Da.copy(e):Da.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(fo,Da,this.up):Ri.lookAt(Da,fo,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Ri),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vg),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];o(e.shapes,u)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),d=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};St.DEFAULT_UP=new F(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new F,Ci=new F,Ql=new F,Ii=new F,wr=new F,Tr=new F,Wd=new F,eh=new F,th=new F,nh=new F,ih=new it,sh=new it,rh=new it,ls=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ii.subVectors(e,t),s.cross(ii);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){ii.subVectors(s,t),Ci.subVectors(i,t),Ql.subVectors(e,t);let r=ii.dot(ii),a=ii.dot(Ci),c=ii.dot(Ql),l=Ci.dot(Ci),h=Ci.dot(Ql),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(r*h-a*c)*f;return o.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,s,o,r,a,c){return this.getBarycoord(e,t,i,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ii.x),c.addScaledVector(r,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,i,s,o,r){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,i),rh.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ih,o.x),r.addScaledVector(sh,o.y),r.addScaledVector(rh,o.z),r}static isFrontFacing(e,t,i,s){return ii.subVectors(i,t),Ci.subVectors(e,t),ii.cross(Ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ii.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;wr.subVectors(s,i),Tr.subVectors(o,i),eh.subVectors(e,i);let c=wr.dot(eh),l=Tr.dot(eh);if(c<=0&&l<=0)return t.copy(i);th.subVectors(e,s);let h=wr.dot(th),u=Tr.dot(th);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(i).addScaledVector(wr,r);nh.subVectors(e,o);let d=wr.dot(nh),g=Tr.dot(nh);if(g>=0&&d<=g)return t.copy(o);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Tr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Wd.subVectors(o,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Wd,a);let m=1/(p+x+f);return r=x*m,a=f*m,t.copy(i).addScaledVector(wr,r).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function oh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=jh(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=oh(r,o,e+1/3),this.g=oh(r,o,e),this.b=oh(r,o,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ut){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=up[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return pt.fromWorkingColorSpace(hn.copy(this),e),Math.round(at(hn.r*255,0,255))*65536+Math.round(at(hn.g*255,0,255))*256+Math.round(at(hn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(hn.copy(this),t);let i=hn.r,s=hn.g,o=hn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case i:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-i)/u+2;break;case o:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Ut){pt.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,i=hn.g,s=hn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Ua);let i=_o(as.h,Ua.h,t),s=_o(as.s,Ua.s,t),o=_o(as.l,Ua.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Oe;Oe.NAMES=up;var _g=0,yn=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=Cs,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tc&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rn=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new F,Na=new Se,Mg=0,ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ic,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),o=yt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}};var bo=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ro=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},Sg=0,Bn=new je,ah=new St,Ar=new F,Un=new Nn,po=new Nn,Qt=new F,mt=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?Ro:bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Qe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];Un.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];po.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Un.min,po.min),Un.expandByPoint(Qt),Qt.addVectors(Un.max,po.max),Un.expandByPoint(Qt)):(Un.expandByPoint(po.min),Un.expandByPoint(po.max))}Un.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)Qt.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Qt.fromBufferAttribute(a,l),c&&(Ar.fromBufferAttribute(e,l),Qt.add(Ar)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let b=0;b<i.count;b++)a[b]=new F,c[b]=new F;let l=new F,h=new F,u=new F,f=new Se,d=new Se,g=new Se,x=new F,p=new F;function m(b,w,S){l.fromBufferAttribute(i,b),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,S),f.fromBufferAttribute(o,b),d.fromBufferAttribute(o,w),g.fromBufferAttribute(o,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(U),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(U),a[b].add(x),a[w].add(x),a[S].add(x),c[b].add(p),c[w].add(p),c[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let b=0,w=M.length;b<w;++b){let S=M[b],U=S.start,B=S.count;for(let H=U,V=U+B;H<V;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let _=new F,y=new F,E=new F,T=new F;function A(b){E.fromBufferAttribute(s,b),T.copy(E);let w=a[b];_.copy(w),_.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(T,w);let U=y.dot(c[b])<0?-1:1;r.setXYZW(b,_.x,_.y,_.z,U)}for(let b=0,w=M.length;b<w;++b){let S=M[b],U=S.start,B=S.count;for(let H=U,V=U+B;H<V;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,o=new F,r=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let o=e.morphAttributes;for(let l in o){let h=[],u=o[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xd=new je,As=new Ns,za=new En,qd=new F,Fa=new F,ka=new F,Oa=new F,ch=new F,Ba=new F,Yd=new F,Va=new F,Ze=class extends St{constructor(e=new mt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){Ba.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let h=a[c],u=o[c];h!==0&&(ch.fromBufferAttribute(u,e),r?Ba.addScaledVector(ch,h):Ba.addScaledVector(ch.sub(t),h))}t.add(Ba)}return t}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(o),As.copy(e.ray).recast(e.near),!(za.containsPoint(As.origin)===!1&&(As.intersectSphere(za,qd)===null||As.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Xd.copy(o).invert(),As.copy(e.ray).applyMatrix4(Xd),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=r[p.materialIndex],M=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,E=_;y<E;y+=3){let T=a.getX(y),A=a.getX(y+1),b=a.getX(y+2);s=Ha(this,m,e,i,l,h,u,T,A,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=Ha(this,r,e,i,l,h,u,M,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=r[p.materialIndex],M=Math.max(p.start,d.start),_=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,E=_;y<E;y+=3){let T=y,A=y+1,b=y+2;s=Ha(this,m,e,i,l,h,u,T,A,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=p,_=p+1,y=p+2;s=Ha(this,r,e,i,l,h,u,M,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function wg(n,e,t,i,s,o,r,a){let c;if(e.side===vn?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,e.side===ri,a),c===null)return null;Va.copy(a),Va.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:n}}function Ha(n,e,t,i,s,o,r,a,c,l){n.getVertexPosition(a,Fa),n.getVertexPosition(c,ka),n.getVertexPosition(l,Oa);let h=wg(n,e,t,i,Fa,ka,Oa,Yd);if(h){let u=new F;ls.getBarycoord(Yd,Fa,ka,Oa,u),s&&(h.uv=ls.getInterpolatedAttribute(s,a,c,l,u,new Se)),o&&(h.uv1=ls.getInterpolatedAttribute(o,a,c,l,u,new Se)),r&&(h.normal=ls.getInterpolatedAttribute(r,a,c,l,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new F,materialIndex:0};ls.getNormal(Fa,ka,Oa,f.normal),h.face=f,h.barycoord=u}return h}var bn=class n extends mt{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function g(x,p,m,M,_,y,E,T,A,b,w){let S=y/A,U=E/b,B=y/2,H=E/2,V=T/2,Q=A+1,K=b+1,P=0,N=0,z=new F;for(let Y=0;Y<K;Y++){let te=Y*U-H;for(let ue=0;ue<Q;ue++){let re=ue*S-B;z[x]=re*M,z[p]=te*_,z[m]=V,l.push(z.x,z.y,z.z),z[x]=0,z[p]=0,z[m]=T>0?1:-1,h.push(z.x,z.y,z.z),u.push(ue/A),u.push(1-Y/b),P+=1}}for(let Y=0;Y<b;Y++)for(let te=0;te<A;te++){let ue=f+te+Q*Y,re=f+te+Q*(Y+1),L=f+(te+1)+Q*(Y+1),C=f+(te+1)+Q*Y;c.push(ue,re,C),c.push(re,L,C),N+=6}a.addGroup(d,N,w),d+=N,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=Zs(n[t]);for(let s in i)e[s]=i[s]}return e}function Tg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $h(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var dp={clone:Zs,merge:fn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Co=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new F,Kd=new Se,Zd=new Se,Wt=class extends Co{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,Zd),t.subVectors(Zd,Kd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,br=1,oc=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Er,br,e,t);s.layers=this.layers,this.add(s);let o=new Wt(Er,br,e,t);o.layers=this.layers,this.add(o);let r=new Wt(Er,br,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Er,br,e,t);a.layers=this.layers,this.add(a);let c=new Wt(Er,br,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Er,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===To)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Io=class extends Kt{constructor(e,t,i,s,o,r,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ws,super(e,t,i,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Io(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bn(5,5,5),o=new wt({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Xi});o.uniforms.tEquirect.value=t;let r=new Ze(s,o),a=t.minFilter;return t.minFilter===on&&(t.minFilter=zt),new oc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},Bt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Po=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zi=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new F,Fr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),o=yt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var jd=new F,Jd=new it,$d=new it,Rg=new F,Qd=new je,Ga=new F,lh=new En,ef=new je,hh=new Ns,Lo=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yh,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ga),this.boundingBox.expandByPoint(Ga)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ga),this.boundingSphere.expandByPoint(Ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lh.copy(this.boundingSphere),lh.applyMatrix4(s),e.ray.intersectsSphere(lh)!==!1&&(ef.copy(s).invert(),hh.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Jd.fromBufferAttribute(s.attributes.skinIndex,e),$d.fromBufferAttribute(s.attributes.skinWeight,e),jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let r=$d.getComponent(o);if(r!==0){let a=Jd.getComponent(o);Qd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Rg.copy(jd).applyMatrix4(Qd),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},oi=class extends Kt{constructor(e=null,t=1,i=1,s,o,r,a,c,l=nn,h=nn,u,f){super(null,r,a,c,l,h,s,o,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tf=new je,Cg=new je,Do=class n{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let a=e[o]?e[o].matrixWorld:Cg;tf.multiplyMatrices(a,t[o]),tf.toArray(i,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new oi(t,e,e,kn,qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let o=e.bones[i],r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new kr),this.bones.push(r),this.boneInverses.push(new je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,o=t.length;s<o;s++){let r=t[s];e.bones.push(r.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},mi=class extends ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new je,nf=new je,Wa=[],sf=new Nn,Ig=new je,mo=new Ze,go=new En,Wn=class extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),sf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),go.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(i),e.ray.intersectsSphere(go)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Rr),nf.multiplyMatrices(i,Rr),mo.matrixWorld=nf,mo.raycast(e,Wa);for(let r=0,a=Wa.length;r<a;r++){let c=Wa[r];c.instanceId=o,c.object=this,t.push(c)}Wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(s*this.count),s,this.count,ps,qn));let o=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=s*e;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uh=new F,Pg=new F,Lg=new Qe,di=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=uh.subVectors(i,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(uh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lg.getNormalMatrix(e),s=this.coplanarPoint(uh).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new En,Xa=new F,Or=class{constructor(e=new di,t=new di,i=new di,s=new di,o=new di,r=new di){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi){let i=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],M=s[13],_=s[14],y=s[15];if(i[0].setComponents(c-o,f-l,p-d,y-m).normalize(),i[1].setComponents(c+o,f+l,p+d,y+m).normalize(),i[2].setComponents(c+r,f+h,p+g,y+M).normalize(),i[3].setComponents(c-r,f-h,p-g,y-M).normalize(),i[4].setComponents(c-a,f-u,p-x,y-_).normalize(),t===pi)i[5].setComponents(c+a,f+u,p+x,y+_).normalize();else if(t===To)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Br=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new F,lc=new F,rf=new je,xo=new Ns,qa=new En,dh=new F,of=new F,zs=class extends St{constructor(e=new mt,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,o=t.count;s<o;s++)cc.fromBufferAttribute(t,s-1),lc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=cc.distanceTo(lc);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=o,e.ray.intersectsSphere(qa)===!1)return;rf.copy(s).invert(),xo.copy(e.ray).applyMatrix4(rf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=d,p=g-1;x<p;x+=l){let m=h.getX(x),M=h.getX(x+1),_=Ya(this,e,xo,c,m,M,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=Ya(this,e,xo,c,x,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let x=d,p=g-1;x<p;x+=l){let m=Ya(this,e,xo,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ya(this,e,xo,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Ya(n,e,t,i,s,o,r){let a=n.geometry.attributes.position;if(cc.fromBufferAttribute(a,s),lc.fromBufferAttribute(a,o),t.distanceSqToSegment(cc,lc,dh,of)>i)return;dh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(dh);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var af=new F,cf=new F,Uo=class extends zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,o=t.count;s<o;s+=2)af.fromBufferAttribute(t,s),cf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+af.distanceTo(cf);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},No=class extends zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lf=new je,wh=new Ns,Ka=new En,Za=new F,Fi=class extends St{constructor(e=new mt,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=o,e.ray.intersectsSphere(Ka)===!1)return;lf.copy(s).invert(),wh.copy(e.ray).applyMatrix4(lf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let g=f,x=d;g<x;g++){let p=l.getX(g);Za.fromBufferAttribute(u,p),hf(Za,p,c,s,e,t,this)}}else{let f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,x=d;g<x;g++)Za.fromBufferAttribute(u,g),hf(Za,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function hf(n,e,t,i,s,o,r){let a=wh.distanceSqToPoint(n);if(a<t){let c=new F;wh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var ki=class extends Kt{constructor(e,t,i,s,o,r,a,c,l){super(e,t,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zo=class extends Kt{constructor(e,t,i,s,o,r,a,c,l,h=Rs){if(h!==Rs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Rs&&(i=fs),i===void 0&&h===Ps&&(i=Ys),super(null,s,o,r,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);let h=i[s],f=i[s+1]-h,d=(r-h)/f;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new Se:new F);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],o=[],r=[],a=new F,c=new je;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}o[0]=new F,r[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,g))}r[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos(at(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let g=1;g<=e;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Hr=class extends zn{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Se){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends Hr{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let n=0,e=0,t=0,i=0;function s(o,r,a,c){n=o,e=a,t=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let f=(r-o)/l-(a-o)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+u)+(c-a)/u;f*=h,d*=h,s(r,a,f,d)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}var ja=new F,fh=new Qh,ph=new Qh,mh=new Qh,uc=class extends zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(ja.subVectors(s[0],s[1]).add(s[0]),l=ja);let u=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(ja.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ja),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),fh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),ph.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),mh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ph.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),mh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(fh.calc(c),ph.calc(c),mh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uf(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+o+r)*c+(-3*t+3*i-2*o-r)*a+o*n+t}function Dg(n,e){let t=1-n;return t*t*e}function Ug(n,e){return 2*(1-n)*n*e}function Ng(n,e){return n*n*e}function Mo(n,e,t,i){return Dg(n,e)+Ug(n,t)+Ng(n,i)}function zg(n,e){let t=1-n;return t*t*t*e}function Fg(n,e){let t=1-n;return 3*t*t*n*e}function kg(n,e){return 3*(1-n)*n*n*e}function Og(n,e){return n*n*n*e}function So(n,e,t,i,s){return zg(n,e)+Fg(n,t)+kg(n,i)+Og(n,s)}var Fo=class extends zn{constructor(e=new Se,t=new Se,i=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Se){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(So(e,s.x,o.x,r.x,a.x),So(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dc=class extends zn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(So(e,s.x,o.x,r.x,a.x),So(e,s.y,o.y,r.y,a.y),So(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends zn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends zn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends zn{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Mo(e,s.x,o.x,r.x),Mo(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends zn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Mo(e,s.x,o.x,r.x),Mo(e,s.y,o.y,r.y),Mo(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(uf(a,c.x,l.x,h.x,u.x),uf(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Th=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:uc,CubicBezierCurve:Fo,CubicBezierCurve3:dc,EllipseCurve:Hr,LineCurve:ko,LineCurve3:fc,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:pc,SplineCurve:Bo}),mc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Th[s.type]().fromJSON(s))}return this}},Vo=class extends mc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ko(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new Oo(this.currentPoint.clone(),new Se(e,t),new Se(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new Fo(this.currentPoint.clone(),new Se(e,t),new Se(i,s),new Se(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Bo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,o,r,a,c),this}absellipse(e,t,i,s,o,r,a,c){let l=new Hr(e,t,i,s,o,r,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Fs=class n extends mt{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let h=[],u=[],f=[],d=[],g=0,x=[],p=i/2,m=0;M(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function M(){let y=new F,E=new F,T=0,A=(t-e)/i;for(let b=0;b<=o;b++){let w=[],S=b/o,U=S*(t-e)+e;for(let B=0;B<=s;B++){let H=B/s,V=H*c+a,Q=Math.sin(V),K=Math.cos(V);E.x=U*Q,E.y=-S*i+p,E.z=U*K,u.push(E.x,E.y,E.z),y.set(Q,A,K).normalize(),f.push(y.x,y.y,y.z),d.push(H,1-S),w.push(g++)}x.push(w)}for(let b=0;b<s;b++)for(let w=0;w<o;w++){let S=x[w][b],U=x[w+1][b],B=x[w+1][b+1],H=x[w][b+1];(e>0||w!==0)&&(h.push(S,U,H),T+=3),(t>0||w!==o-1)&&(h.push(U,B,H),T+=3)}l.addGroup(m,T,0),m+=T}function _(y){let E=g,T=new Se,A=new F,b=0,w=y===!0?e:t,S=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),g++;let U=g;for(let B=0;B<=s;B++){let V=B/s*c+a,Q=Math.cos(V),K=Math.sin(V);A.x=w*K,A.y=p*S,A.z=w*Q,u.push(A.x,A.y,A.z),f.push(0,S,0),T.x=Q*.5+.5,T.y=K*.5*S+.5,d.push(T.x,T.y),g++}for(let B=0;B<s;B++){let H=E+B,V=U+B;y===!0?h.push(V,V+1,H):h.push(V+1,V,H),b+=3}l.addGroup(m,b,y===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gc=class n extends mt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let o=[],r=[];a(s),l(i),h(),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(o.slice(),3)),this.setAttribute("uv",new ct(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new F,y=new F,E=new F;for(let T=0;T<t.length;T+=3)d(t[T+0],_),d(t[T+1],y),d(t[T+2],E),c(_,y,E,M)}function c(M,_,y,E){let T=E+1,A=[];for(let b=0;b<=T;b++){A[b]=[];let w=M.clone().lerp(y,b/T),S=_.clone().lerp(y,b/T),U=T-b;for(let B=0;B<=U;B++)B===0&&b===T?A[b][B]=w:A[b][B]=w.clone().lerp(S,B/U)}for(let b=0;b<T;b++)for(let w=0;w<2*(T-b)-1;w++){let S=Math.floor(w/2);w%2===0?(f(A[b][S+1]),f(A[b+1][S]),f(A[b][S])):(f(A[b][S+1]),f(A[b+1][S+1]),f(A[b+1][S]))}}function l(M){let _=new F;for(let y=0;y<o.length;y+=3)_.x=o[y+0],_.y=o[y+1],_.z=o[y+2],_.normalize().multiplyScalar(M),o[y+0]=_.x,o[y+1]=_.y,o[y+2]=_.z}function h(){let M=new F;for(let _=0;_<o.length;_+=3){M.x=o[_+0],M.y=o[_+1],M.z=o[_+2];let y=p(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;r.push(y,1-E)}g(),u()}function u(){for(let M=0;M<r.length;M+=6){let _=r[M+0],y=r[M+2],E=r[M+4],T=Math.max(_,y,E),A=Math.min(_,y,E);T>.9&&A<.1&&(_<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),E<.2&&(r[M+4]+=1))}}function f(M){o.push(M.x,M.y,M.z)}function d(M,_){let y=M*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let M=new F,_=new F,y=new F,E=new F,T=new Se,A=new Se,b=new Se;for(let w=0,S=0;w<o.length;w+=9,S+=6){M.set(o[w+0],o[w+1],o[w+2]),_.set(o[w+3],o[w+4],o[w+5]),y.set(o[w+6],o[w+7],o[w+8]),T.set(r[S+0],r[S+1]),A.set(r[S+2],r[S+3]),b.set(r[S+4],r[S+5]),E.copy(M).add(_).add(y).divideScalar(3);let U=p(E);x(T,S+0,M,U),x(A,S+2,_,U),x(b,S+4,y,U)}}function x(M,_,y,E){E<0&&M.x===1&&(r[_]=M.x-1),y.x===0&&y.z===0&&(r[_]=E/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Oi=class extends Vo{constructor(e){super(e),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Vo().fromJSON(s))}return this}},Ah=class{static triangulate(e,t,i=2){let s=t&&t.length,o=s?t[0]*i:e.length,r=fp(e,0,o,i,!0),a=[];if(!r||r.next===r.prev)return a;let c,l,h,u,f,d,g;if(s&&(r=Wg(e,t,r,i)),e.length>80*i){c=h=e[0],l=u=e[1];for(let x=i;x<o;x+=i)f=e[x],d=e[x+1],f<c&&(c=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d);g=Math.max(h-c,u-l),g=g!==0?32767/g:0}return Ho(r,a,i,c,l,g,0),a}};function fp(n,e,t,i,s){let o,r;if(s===tx(n,e,t,i)>0)for(o=e;o<t;o+=i)r=df(o,n[o],n[o+1],r);else for(o=t-i;o>=e;o-=i)r=df(o,n[o],n[o+1],r);return r&&gl(r,r.next)&&(Wo(r),r=r.next),r}function ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(gl(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ho(n,e,t,i,s,o,r){if(!n)return;!r&&o&&Zg(n,i,s,o);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?Vg(n,i,s,o):Bg(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Wo(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=Hg(ks(n),e,t),Ho(n,e,t,i,s,o,2)):r===2&&Gg(n,e,t,i,s,o):Ho(ks(n),e,t,i,s,o,1);break}}}function Bg(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,c=t.y,l=i.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,f=s>o?s>r?s:r:o>r?o:r,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Cr(s,a,o,c,r,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vg(n,e,t,i){let s=n.prev,o=n,r=n.next;if(Nt(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,f=r.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=Eh(d,g,e,t,i),M=Eh(x,p,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&Cr(a,h,c,u,l,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==r&&Cr(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&Cr(a,h,c,u,l,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==r&&Cr(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Hg(n,e,t){let i=n;do{let s=i.prev,o=i.next.next;!gl(s,o)&&pp(s,i,i.next,o)&&Go(s,o)&&Go(o,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),Wo(i),Wo(i.next),i=n=o),i=i.next}while(i!==n);return ks(i)}function Gg(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&$g(r,a)){let c=mp(r,a);r=ks(r,r.next),c=ks(c,c.next),Ho(r,e,t,i,s,o,0),Ho(c,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Wg(n,e,t,i){let s=[],o,r,a,c,l;for(o=0,r=e.length;o<r;o++)a=e[o]*i,c=o<r-1?e[o+1]*i:n.length,l=fp(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Jg(l));for(s.sort(Xg),o=0;o<s.length;o++)t=qg(s[o],t);return t}function Xg(n,e){return n.x-e.x}function qg(n,e){let t=Yg(n,e);if(!t)return e;let i=mp(t,n);return ks(i,i.next),ks(t,t.next)}function Yg(n,e){let t=e,i=-1/0,s,o=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=o&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do o>=t.x&&t.x>=c&&o!==t.x&&Cr(r<l?o:i,r,c,l,r<l?i:o,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(o-t.x),Go(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Kg(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Kg(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function Zg(n,e,t,i){let s=n;do s.z===0&&(s.z=Eh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,jg(s)}function jg(n){let e,t,i,s,o,r,a,c,l=1;do{for(t=n,n=null,o=null,r=0;t;){for(r++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;t=i}o.nextZ=null,l*=2}while(r>1);return n}function Eh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Jg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cr(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function $g(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Qg(n,e)&&(Go(n,e)&&Go(e,n)&&ex(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||gl(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function gl(n,e){return n.x===e.x&&n.y===e.y}function pp(n,e,t,i){let s=$a(Nt(n,e,t)),o=$a(Nt(n,e,i)),r=$a(Nt(t,i,n)),a=$a(Nt(t,i,e));return!!(s!==o&&r!==a||s===0&&Ja(n,t,e)||o===0&&Ja(n,i,e)||r===0&&Ja(t,n,i)||a===0&&Ja(t,e,i))}function Ja(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function $a(n){return n>0?1:n<0?-1:0}function Qg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Go(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function ex(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function mp(n,e){let t=new bh(n.i,n.x,n.y),i=new bh(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function df(n,e,t,i){let s=new bh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tx(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var Ui=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];ff(e),pf(i,e);let r=e.length;t.forEach(ff);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,pf(i,t[c]);let a=Ah.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};function ff(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function pf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Xo=class n extends mt{constructor(e=new Oi([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:nx,_,y=!1,E,T,A,b;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,E=m.computeFrenetFrames(h,!1),T=new F,A=new F,b=new F),f||(p=0,d=0,g=0,x=0);let w=a.extractPoints(l),S=w.shape,U=w.holes;if(!Ui.isClockWise(S)){S=S.reverse();for(let O=0,J=U.length;O<J;O++){let D=U[O];Ui.isClockWise(D)&&(U[O]=D.reverse())}}let H=Ui.triangulateShape(S,U),V=S;for(let O=0,J=U.length;O<J;O++){let D=U[O];S=S.concat(D)}function Q(O,J,D){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(J,D)}let K=S.length,P=H.length;function N(O,J,D){let de,he,ye,fe=O.x-J.x,Ee=O.y-J.y,we=D.x-O.x,I=D.y-O.y,v=fe*fe+Ee*Ee,k=fe*I-Ee*we;if(Math.abs(k)>Number.EPSILON){let G=Math.sqrt(v),Z=Math.sqrt(we*we+I*I),W=J.x-Ee/G,ce=J.y+fe/G,xe=D.x-I/Z,ve=D.y+we/Z,Fe=((xe-W)*I-(ve-ce)*we)/(fe*I-Ee*we);de=W+fe*Fe-O.x,he=ce+Ee*Fe-O.y;let me=de*de+he*he;if(me<=2)return new Se(de,he);ye=Math.sqrt(me/2)}else{let G=!1;fe>Number.EPSILON?we>Number.EPSILON&&(G=!0):fe<-Number.EPSILON?we<-Number.EPSILON&&(G=!0):Math.sign(Ee)===Math.sign(I)&&(G=!0),G?(de=-Ee,he=fe,ye=Math.sqrt(v)):(de=fe,he=Ee,ye=Math.sqrt(v/2))}return new Se(de/ye,he/ye)}let z=[];for(let O=0,J=V.length,D=J-1,de=O+1;O<J;O++,D++,de++)D===J&&(D=0),de===J&&(de=0),z[O]=N(V[O],V[D],V[de]);let Y=[],te,ue=z.concat();for(let O=0,J=U.length;O<J;O++){let D=U[O];te=[];for(let de=0,he=D.length,ye=he-1,fe=de+1;de<he;de++,ye++,fe++)ye===he&&(ye=0),fe===he&&(fe=0),te[de]=N(D[de],D[ye],D[fe]);Y.push(te),ue=ue.concat(te)}for(let O=0;O<p;O++){let J=O/p,D=d*Math.cos(J*Math.PI/2),de=g*Math.sin(J*Math.PI/2)+x;for(let he=0,ye=V.length;he<ye;he++){let fe=Q(V[he],z[he],de);ee(fe.x,fe.y,-D)}for(let he=0,ye=U.length;he<ye;he++){let fe=U[he];te=Y[he];for(let Ee=0,we=fe.length;Ee<we;Ee++){let I=Q(fe[Ee],te[Ee],de);ee(I.x,I.y,-D)}}}let re=g+x;for(let O=0;O<K;O++){let J=f?Q(S[O],ue[O],re):S[O];y?(A.copy(E.normals[0]).multiplyScalar(J.x),T.copy(E.binormals[0]).multiplyScalar(J.y),b.copy(_[0]).add(A).add(T),ee(b.x,b.y,b.z)):ee(J.x,J.y,0)}for(let O=1;O<=h;O++)for(let J=0;J<K;J++){let D=f?Q(S[J],ue[J],re):S[J];y?(A.copy(E.normals[O]).multiplyScalar(D.x),T.copy(E.binormals[O]).multiplyScalar(D.y),b.copy(_[O]).add(A).add(T),ee(b.x,b.y,b.z)):ee(D.x,D.y,u/h*O)}for(let O=p-1;O>=0;O--){let J=O/p,D=d*Math.cos(J*Math.PI/2),de=g*Math.sin(J*Math.PI/2)+x;for(let he=0,ye=V.length;he<ye;he++){let fe=Q(V[he],z[he],de);ee(fe.x,fe.y,u+D)}for(let he=0,ye=U.length;he<ye;he++){let fe=U[he];te=Y[he];for(let Ee=0,we=fe.length;Ee<we;Ee++){let I=Q(fe[Ee],te[Ee],de);y?ee(I.x,I.y+_[h-1].y,_[h-1].x+D):ee(I.x,I.y,u+D)}}}L(),C();function L(){let O=s.length/3;if(f){let J=0,D=K*J;for(let de=0;de<P;de++){let he=H[de];ge(he[2]+D,he[1]+D,he[0]+D)}J=h+p*2,D=K*J;for(let de=0;de<P;de++){let he=H[de];ge(he[0]+D,he[1]+D,he[2]+D)}}else{for(let J=0;J<P;J++){let D=H[J];ge(D[2],D[1],D[0])}for(let J=0;J<P;J++){let D=H[J];ge(D[0]+K*h,D[1]+K*h,D[2]+K*h)}}i.addGroup(O,s.length/3-O,0)}function C(){let O=s.length/3,J=0;oe(V,J),J+=V.length;for(let D=0,de=U.length;D<de;D++){let he=U[D];oe(he,J),J+=he.length}i.addGroup(O,s.length/3-O,1)}function oe(O,J){let D=O.length;for(;--D>=0;){let de=D,he=D-1;he<0&&(he=O.length-1);for(let ye=0,fe=h+p*2;ye<fe;ye++){let Ee=K*ye,we=K*(ye+1),I=J+de+Ee,v=J+he+Ee,k=J+he+we,G=J+de+we;ze(I,v,k,G)}}}function ee(O,J,D){c.push(O),c.push(J),c.push(D)}function ge(O,J,D){le(O),le(J),le(D);let de=s.length/3,he=M.generateTopUV(i,s,de-3,de-2,de-1);Ue(he[0]),Ue(he[1]),Ue(he[2])}function ze(O,J,D,de){le(O),le(J),le(de),le(J),le(D),le(de);let he=s.length/3,ye=M.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);Ue(ye[0]),Ue(ye[1]),Ue(ye[3]),Ue(ye[1]),Ue(ye[2]),Ue(ye[3])}function le(O){s.push(c[O*3+0]),s.push(c[O*3+1]),s.push(c[O*3+2])}function Ue(O){o.push(O.x),o.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ix(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Th[s.type]().fromJSON(s)),new n(i,e.options)}},nx={generateTopUV:function(n,e,t,i,s){let o=e[t*3],r=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Se(o,r),new Se(a,c),new Se(l,h)]},generateSideWallUV:function(n,e,t,i,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[o*3],p=e[o*3+1],m=e[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new Se(r,1-c),new Se(l,1-u),new Se(f,1-g),new Se(x,1-m)]:[new Se(a,1-c),new Se(h,1-u),new Se(d,1-g),new Se(p,1-m)]}};function ix(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gr=class n extends gc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Xn=class n extends mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let M=m*f-r;for(let _=0;_<l;_++){let y=_*u-o;g.push(y,-M,0),x.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let _=M+l*m,y=M+l*(m+1),E=M+1+l*(m+1),T=M+1+l*m;d.push(_,y,T),d.push(y,E,T)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qo=class n extends mt{constructor(e=new Oi([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],o=[],r=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(r,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;Ui.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];Ui.isClockWise(M)===!0&&(g[p]=M.reverse())}let x=Ui.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){let M=d[p];s.push(M.x,M.y,0),o.push(0,0,1),r.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){let M=x[p],_=M[0]+u,y=M[1]+u,E=M[2]+u;i.push(_,y,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return sx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};function sx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var us=class n extends mt{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(r+a,Math.PI),l=0,h=[],u=new F,f=new F,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let M=[],_=m/i,y=0;m===0&&r===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(s+T*o)*Math.sin(r+_*a),u.y=e*Math.cos(r+_*a),u.z=e*Math.sin(s+T*o)*Math.sin(r+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(T+y,1-_),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let _=h[m][M+1],y=h[m][M],E=h[m+1][M],T=h[m+1][M+1];(m!==0||r>0)&&d.push(_,y,T),(m!==i-1||c<Math.PI)&&d.push(y,E,T)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dn=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Os=class extends yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xc=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function rx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ox(n){function e(s,o){return n[s]-n[o]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function mf(n,e,t){let i=n.length,s=new n.constructor(i);for(let o=0,r=0;r!==i;++o){let a=t[o]*e;for(let c=0;c!==e;++c)s[r++]=n[a+c]}return s}function gp(n,e,t,i){let s=1,o=n[0];for(;o!==void 0&&o[i]===void 0;)o=n[s++];if(o===void 0)return;let r=o[i];if(r!==void 0)if(Array.isArray(r))do r=o[i],r!==void 0&&(e.push(o.time),t.push(...r)),o=n[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[i],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=n[s++];while(o!==void 0);else do r=o[i],r!==void 0&&(e.push(o.time),t.push(r)),o=n[s++];while(o!==void 0)}var Bi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let c=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends Bi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case _h:o=e,a=2*t-i;break;case Mh:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _h:r=e,c=2*i-t;break;case Mh:r=1,c=i+s[1]-s[0];break;default:r=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let E=0;E!==a;++E)o[E]=m*r[h+E]+M*r[l+E]+_*r[c+E]+y*r[u+E];return o}},_c=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)o[f]=r[l+f]*u+r[c+f]*h;return o}},Mc=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&rx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ec,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let u=a*i,f=r*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,c=r*i,l=0;l!==i;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ds;var Vi=class extends Fn{constructor(e,t,i){super(e,t,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ls;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Fn{};Yo.prototype.ValueTypeName="color";var gi=class extends Fn{};gi.prototype.ValueTypeName="number";var Sc=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Hn.slerpFlat(o,0,r,l-a,r,l,c);return o}},xi=class extends Fn{InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Fn{constructor(e,t,i){super(e,t,i)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ls;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Fn{};yi.prototype.ValueTypeName="vector";var Ko=class{constructor(e="",t=-1,i=[],s=jf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Vn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let r=0,a=i.length;r!==a;++r)t.push(cx(i[r]).scale(s));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=i.length;o!==r;++o)t.push(Fn.toJSON(i[o]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let o=t.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);let h=ox(c);c=mf(c,1,h),l=mf(l,1,h),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(o);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let r=[];for(let a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,x){if(d.length!==0){let p=[],m=[];gp(d,p,m,g),p.length!==0&&x.push(new u(f,p,m))}},s=[],o=e.name||"default",r=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let M=0;M!==f[g].morphTargets.length;++M){let _=f[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}s.push(new gi(".morphTargetInfluence["+x+"]",p,m))}c=d.length*r}else{let d=".bones["+t[u].name+"]";i(yi,d+".position",f,"pos",s),i(xi,d+".quaternion",f,"rot",s),i(yi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let o=this.tracks[i];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ax(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return Yo;case"quaternion":return xi;case"bool":case"boolean":return Vi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function cx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ax(n.type);if(n.times===void 0){let t=[],i=[];gp(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Li={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wc=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},xp=new wc,vi=class{constructor(e){this.manager=e!==void 0?e:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Rh=class extends Error{constructor(e,t){super(e),this.response=t}},Wr=class extends vi{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=Li.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:i,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:i,onError:s});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Pi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){M();function M(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,A=h.length;T<A;T++){let b=h[T];b.onProgress&&b.onProgress(E)}m.enqueue(y),M()}},_=>{m.error(_)})}}});return new Response(p)}else throw new Rh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Li.add(e,l);let h=Pi[e];delete Pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Pi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Tc=class extends vi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=Li.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;let a=Lr("img");function c(){h(),Li.add(e,this),t&&t(this),o.manager.itemEnd(e)}function l(u){h(),s&&s(u),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var Bs=class extends vi{constructor(e){super(e)}load(e,t,i,s){let o=new Kt,r=new Tc(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},i,s),o}},Vs=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zo=class extends Vs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gh=new je,gf=new F,xf=new F,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ch=class extends jo{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jo=class extends Vs{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},yf=new je,yo=new F,xh=new F,Ih=class extends jo{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),yo.setFromMatrixPosition(e.matrixWorld),i.position.copy(yo),xh.copy(i.position),xh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(xh),i.updateMatrixWorld(),s.makeTranslation(-yo.x,-yo.y,-yo.z),yf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf)}},Hs=class extends Vs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gi=class extends Co{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ph=class extends jo{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$o=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qo=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=Li.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(l=>{t&&t(l),o.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(e,l),t&&t(l),o.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Li.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});Li.add(e,c),o.manager.itemStart(e)}};var Ac=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var eu="\\[\\]\\.:\\/",lx=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",hx="[^"+eu.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",tu),dx=/(WCOD+)?/.source.replace("WCOD",hx),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),mx=new RegExp("^"+ux+dx+fx+px+"$"),gx=["material","materials","bones","map"],Lh=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);gx.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Lh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);function nu(n,e,t,i){let s=xx(i);switch(t){case Vh:return n*e;case Gh:return n*e;case Wh:return n*e*2;case ps:return n*e/s.components*s.byteLength;case Bc:return n*e/s.components*s.byteLength;case Xh:return n*e*2/s.components*s.byteLength;case Vc:return n*e*2/s.components*s.byteLength;case Hh:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case Hc:return n*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Gc:case Xc:return Math.max(n,8)*Math.max(e,8)/2;case Yc:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ra:case hl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qh:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(n){switch(n){case Mi:case kh:return{byteLength:1,components:1};case Yr:case Oh:case Kr:return{byteLength:2,components:1};case kc:case Oc:return{byteLength:2,components:4};case fs:case Fc:case qn:return{byteLength:4,components:1};case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ec);function Vp(){let n=null,e=!1,t=null,i=null;function s(o,r){t(o,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function yx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_x=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,u1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,x1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,R1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,iy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ay=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ey=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,by=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ny=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Oy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,By=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ky=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:vx,alphahash_pars_fragment:_x,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Tx,aomap_fragment:Ax,aomap_pars_fragment:Ex,batching_pars_vertex:bx,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Ix,bsdfs:Px,iridescence_fragment:Lx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:zx,clipping_planes_vertex:Fx,color_fragment:kx,color_pars_fragment:Ox,color_pars_vertex:Bx,color_vertex:Vx,common:Hx,cube_uv_reflection_fragment:Gx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:Xx,displacementmap_vertex:qx,emissivemap_fragment:Yx,emissivemap_pars_fragment:Kx,colorspace_fragment:Zx,colorspace_pars_fragment:jx,envmap_fragment:Jx,envmap_common_pars_fragment:$x,envmap_pars_fragment:Qx,envmap_pars_vertex:e1,envmap_physical_pars_fragment:u1,envmap_vertex:t1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:s1,fog_pars_fragment:r1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:a1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:l1,lights_pars_begin:h1,lights_toon_fragment:d1,lights_toon_pars_fragment:f1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:x1,lights_fragment_begin:y1,lights_fragment_maps:v1,lights_fragment_end:_1,logdepthbuf_fragment:M1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:w1,logdepthbuf_vertex:T1,map_fragment:A1,map_pars_fragment:E1,map_particle_fragment:b1,map_particle_pars_fragment:R1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:I1,morphinstance_vertex:P1,morphcolor_vertex:L1,morphnormal_vertex:D1,morphtarget_pars_vertex:U1,morphtarget_vertex:N1,normal_fragment_begin:z1,normal_fragment_maps:F1,normal_pars_fragment:k1,normal_pars_vertex:O1,normal_vertex:B1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:Y1,premultiplied_alpha_fragment:K1,project_vertex:Z1,dithering_fragment:j1,dithering_pars_fragment:J1,roughnessmap_fragment:$1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:ey,shadowmap_pars_vertex:ty,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:cy,specularmap_pars_fragment:ly,tonemapping_fragment:hy,tonemapping_pars_fragment:uy,transmission_fragment:dy,transmission_pars_fragment:fy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:yy,background_frag:vy,backgroundCube_vert:_y,backgroundCube_frag:My,cube_vert:Sy,cube_frag:wy,depth_vert:Ty,depth_frag:Ay,distanceRGBA_vert:Ey,distanceRGBA_frag:by,equirect_vert:Ry,equirect_frag:Cy,linedashed_vert:Iy,linedashed_frag:Py,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Uy,meshlambert_frag:Ny,meshmatcap_vert:zy,meshmatcap_frag:Fy,meshnormal_vert:ky,meshnormal_frag:Oy,meshphong_vert:By,meshphong_frag:Vy,meshphysical_vert:Hy,meshphysical_frag:Gy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:Ky,shadow_frag:Zy,sprite_vert:jy,sprite_frag:Jy},Ie={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Si={basic:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:fn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:fn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:fn([Ie.points,Ie.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:fn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:fn([Ie.common,Ie.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:fn([Ie.sprite,Ie.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:fn([Ie.common,Ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:fn([Ie.lights,Ie.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Si.physical={uniforms:fn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var xl={r:0,b:0,g:0},js=new Gn,$y=new je;function Qy(n,e,t,i,s,o,r){let a=new Oe(0),c=o===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,E=g(_);E===null?m(a,c):E&&E.isColor&&(m(E,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===ea)?(h===void 0&&(h=new Ze(new bn(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Zs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),js.copy(y.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(js)),h.material.toneMapped=pt.getTransfer(E.colorSpace)!==vt,(u!==E||f!==E.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Ze(new Xn(2,2),new wt({name:"BackgroundMaterial",uniforms:Zs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pt.getTransfer(E.colorSpace)!==vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(xl,$h(n)),i.buffers.color.setClear(xl.r,xl.g,xl.b,y,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:p,dispose:M}}function ev(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),o=s,r=!1;function a(S,U,B,H,V){let Q=!1,K=u(H,B,U);o!==K&&(o=K,l(o.object)),Q=d(S,H,B,V),Q&&g(S,H,B,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,y(S,U,B,H),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,U,B){let H=B.wireframe===!0,V=i[S.id];V===void 0&&(V={},i[S.id]=V);let Q=V[U.id];Q===void 0&&(Q={},V[U.id]=Q);let K=Q[H];return K===void 0&&(K=f(c()),Q[H]=K),K}function f(S){let U=[],B=[],H=[];for(let V=0;V<t;V++)U[V]=0,B[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,U,B,H){let V=o.attributes,Q=U.attributes,K=0,P=B.getAttributes();for(let N in P)if(P[N].location>=0){let Y=V[N],te=Q[N];if(te===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),Y===void 0||Y.attribute!==te||te&&Y.data!==te.data)return!0;K++}return o.attributesNum!==K||o.index!==H}function g(S,U,B,H){let V={},Q=U.attributes,K=0,P=B.getAttributes();for(let N in P)if(P[N].location>=0){let Y=Q[N];Y===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));let te={};te.attribute=Y,Y&&Y.data&&(te.data=Y.data),V[N]=te,K++}o.attributes=V,o.attributesNum=K,o.index=H}function x(){let S=o.newAttributes;for(let U=0,B=S.length;U<B;U++)S[U]=0}function p(S){m(S,0)}function m(S,U){let B=o.newAttributes,H=o.enabledAttributes,V=o.attributeDivisors;B[S]=1,H[S]===0&&(n.enableVertexAttribArray(S),H[S]=1),V[S]!==U&&(n.vertexAttribDivisor(S,U),V[S]=U)}function M(){let S=o.newAttributes,U=o.enabledAttributes;for(let B=0,H=U.length;B<H;B++)U[B]!==S[B]&&(n.disableVertexAttribArray(B),U[B]=0)}function _(S,U,B,H,V,Q,K){K===!0?n.vertexAttribIPointer(S,U,B,V,Q):n.vertexAttribPointer(S,U,B,H,V,Q)}function y(S,U,B,H){x();let V=H.attributes,Q=B.getAttributes(),K=U.defaultAttributeValues;for(let P in Q){let N=Q[P];if(N.location>=0){let z=V[P];if(z===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){let Y=z.normalized,te=z.itemSize,ue=e.get(z);if(ue===void 0)continue;let re=ue.buffer,L=ue.type,C=ue.bytesPerElement,oe=L===n.INT||L===n.UNSIGNED_INT||z.gpuType===Fc;if(z.isInterleavedBufferAttribute){let ee=z.data,ge=ee.stride,ze=z.offset;if(ee.isInstancedInterleavedBuffer){for(let le=0;le<N.locationSize;le++)m(N.location+le,ee.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let le=0;le<N.locationSize;le++)p(N.location+le);n.bindBuffer(n.ARRAY_BUFFER,re);for(let le=0;le<N.locationSize;le++)_(N.location+le,te/N.locationSize,L,Y,ge*C,(ze+te/N.locationSize*le)*C,oe)}else{if(z.isInstancedBufferAttribute){for(let ee=0;ee<N.locationSize;ee++)m(N.location+ee,z.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ee=0;ee<N.locationSize;ee++)p(N.location+ee);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ee=0;ee<N.locationSize;ee++)_(N.location+ee,te/N.locationSize,L,Y,te*C,te/N.locationSize*ee*C,oe)}}else if(K!==void 0){let Y=K[P];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(N.location,Y);break;case 3:n.vertexAttrib3fv(N.location,Y);break;case 4:n.vertexAttrib4fv(N.location,Y);break;default:n.vertexAttrib1fv(N.location,Y)}}}}M()}function E(){b();for(let S in i){let U=i[S];for(let B in U){let H=U[B];for(let V in H)h(H[V].object),delete H[V];delete U[B]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let U=i[S.id];for(let B in U){let H=U[B];for(let V in H)h(H[V].object),delete H[V];delete U[B]}delete i[S.id]}function A(S){for(let U in i){let B=i[U];if(B[S.id]===void 0)continue;let H=B[S.id];for(let V in H)h(H[V].object),delete H[V];delete B[S.id]}}function b(){w(),r=!0,o!==s&&(o=s,l(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function tv(n,e,t){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function r(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nv(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let b=A===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Mi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==qn&&!b)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:E,maxSamples:T}}function iv(n){let e=this,t=null,i=0,s=!1,o=!1,r=new di,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||o&&!p)o?h(null):l();else{let M=o?0:i,_=M*4,y=m.clippingState||null;c.value=y,y=h(g,f,_,d);for(let E=0;E!==_;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)r.copy(u[_]).applyMatrix4(M,a),r.normal.toArray(p,y),p[y+3]=r.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function sv(n){let e=new WeakMap;function t(r,a){return a===Xr?r.mapping=Ws:a===Nc&&(r.mapping=Xs),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===Xr||a===Nc)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new ac(c.height);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var Jr=4,yp=[.125,.215,.35,.446,.526,.582],Qs=20,iu=new Gi,vp=new Oe,su=null,ru=0,ou=0,au=!1,$s=(1+Math.sqrt(5))/2,jr=1/$s,_p=[new F(-$s,jr,0),new F($s,jr,0),new F(-jr,0,$s),new F(jr,0,$s),new F(0,$s,-jr),new F(0,$s,jr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],rv=new F,_l=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,o={}){let{size:r=256,position:a=rv}=o;su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(su,ru,ou),this._renderer.xr.enabled=au,e.scissorTest=!1,yl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Kr,format:kn,colorSpace:sn,depthBuffer:!1},s=Mp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(o)),this._blurMaterial=av(o,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,iu)}_sceneToCubeUV(e,t,i,s,o){let c=new Wt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(vp),u.toneMapping=qi,u.autoClear=!1;let g=new rn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),x=new Ze(new bn,g),p=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy(vp),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[M],o.y,o.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[M],o.z)):(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[M]));let y=this._cubeSize;yl(s,_*y,M>2?y:0,y,y),u.setRenderTarget(s),p&&u.render(x,c),u.render(e,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ws||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new Ze(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;yl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(r,iu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=_p[(s-o-1)%_p.length];this._blur(e,o-1,o,r,a)}t.autoClear=i}_blur(e,t,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",o),this._halfBlur(r,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Qs-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):Qs;p>Qs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Qs}`);let m=[],M=0;for(let A=0;A<Qs;++A){let b=A/x,w=Math.exp(-b*b/2);m.push(w),A===0?M+=w:A<p&&(M+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let y=this._sizeLods[s],E=3*y*(s>_-Jr?s-_+Jr:0),T=4*(this._cubeSize-y);yl(t,E,T,3*y,2*y),c.setRenderTarget(t),c.render(u,iu)}};function ov(n){let e=[],t=[],i=[],s=n,o=n-Jr+1+yp.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>n-Jr?c=yp[r-n+Jr-1]:r===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*d),_=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,b=T>2?0:-1,w=[A,b,0,A+2/3,b,0,A+2/3,b+1,0,A,b,0,A+2/3,b+1,0,A,b+1,0];M.set(w,x*g*T),_.set(f,p*g*T);let S=[T,T,T,T,T,T];y.set(S,m*g*T)}let E=new mt;E.setAttribute("position",new ut(M,x)),E.setAttribute("uv",new ut(_,p)),E.setAttribute("faceIndex",new ut(y,m)),e.push(E),s>Jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Mp(n,e,t){let i=new An(n,e,t);return i.texture.mapping=ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function av(n,e,t){let i=new Float32Array(Qs),s=new F(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Sp(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function wp(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function xu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xr||c===Nc,h=c===Ws||c===Xs;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new _l(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new _l(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function lv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&gs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hv(n,e,t,i){let s={},o=new WeakMap;function r(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];let d=o.get(f);d&&(e.remove(d),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let _=0,y=M.length;_<y;_+=3){let E=M[_+0],T=M[_+1],A=M[_+2];f.push(E,T,T,A,A,E)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,y=M.length/3-1;_<y;_+=3){let E=_+0,T=_+1,A=_+2;f.push(E,T,T,A,A,E)}}else return;let p=new(Jh(f)?Ro:bo)(f,1);p.version=x;let m=o.get(u);m&&e.remove(m),o.set(u,p)}function h(u){let f=o.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function uv(n,e,t){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,d){n.drawElements(i,d,o,f*r),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,o,f*r,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function u(f,d,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/r,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,o,f,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M]*x[M];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fv(n,e,t){let i=new WeakMap,s=new it;function o(r,a,c){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*E*4*u),A=new Ao(T,y,E,u);A.type=qn,A.needsUpdate=!0;let b=_*4;for(let S=0;S<u;S++){let U=p[S],B=m[S],H=M[S],V=y*E*4*S;for(let Q=0;Q<U.count;Q++){let K=Q*b;d===!0&&(s.fromBufferAttribute(U,Q),T[V+K+0]=s.x,T[V+K+1]=s.y,T[V+K+2]=s.z,T[V+K+3]=0),g===!0&&(s.fromBufferAttribute(B,Q),T[V+K+4]=s.x,T[V+K+5]=s.y,T[V+K+6]=s.z,T[V+K+7]=0),x===!0&&(s.fromBufferAttribute(H,Q),T[V+K+8]=s.x,T[V+K+9]=s.y,T[V+K+10]=s.z,T[V+K+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Se(y,E)},i.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function pv(n,e,t,i){let s=new WeakMap;function o(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}var Hp=new Kt,Tp=new zo(1,1),Gp=new Ao,Wp=new Ur,Xp=new Io,Ap=[],Ep=[],bp=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function Qr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=Ap[s];if(o===void 0&&(o=new Float32Array(s),Ap[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sl(n,e){let t=Ep[e];t===void 0&&(t=new Int32Array(e),Ep[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function vv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;Cp.set(i),n.uniformMatrix2fv(this.addr,!1,Cp),jt(t,i)}}function _v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;Rp.set(i),n.uniformMatrix3fv(this.addr,!1,Rp),jt(t,i)}}function Mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;bp.set(i),n.uniformMatrix4fv(this.addr,!1,bp),jt(t,i)}}function Sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Tp.compareFunction=Kh,o=Tp):o=Hp,t.setTexture2D(e||o,s)}function Pv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wp,s)}function Lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Xp,s)}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gp,s)}function Uv(n){switch(n){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return yv;case 35674:return vv;case 35675:return _v;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Ev;case 36294:return bv;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Nv(n,e){n.uniform1fv(this.addr,e)}function zv(n,e){let t=Qr(e,this.size,2);n.uniform2fv(this.addr,t)}function Fv(n,e){let t=Qr(e,this.size,3);n.uniform3fv(this.addr,t)}function kv(n,e){let t=Qr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ov(n,e){let t=Qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bv(n,e){let t=Qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Vv(n,e){let t=Qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hv(n,e){n.uniform1iv(this.addr,e)}function Gv(n,e){n.uniform2iv(this.addr,e)}function Wv(n,e){n.uniform3iv(this.addr,e)}function Xv(n,e){n.uniform4iv(this.addr,e)}function qv(n,e){n.uniform1uiv(this.addr,e)}function Yv(n,e){n.uniform2uiv(this.addr,e)}function Kv(n,e){n.uniform3uiv(this.addr,e)}function Zv(n,e){n.uniform4uiv(this.addr,e)}function jv(n,e,t){let i=this.cache,s=e.length,o=Sl(t,s);Zt(i,o)||(n.uniform1iv(this.addr,o),jt(i,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Hp,o[r])}function Jv(n,e,t){let i=this.cache,s=e.length,o=Sl(t,s);Zt(i,o)||(n.uniform1iv(this.addr,o),jt(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Wp,o[r])}function $v(n,e,t){let i=this.cache,s=e.length,o=Sl(t,s);Zt(i,o)||(n.uniform1iv(this.addr,o),jt(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Xp,o[r])}function Qv(n,e,t){let i=this.cache,s=e.length,o=Sl(t,s);Zt(i,o)||(n.uniform1iv(this.addr,o),jt(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Gp,o[r])}function e_(n){switch(n){case 5126:return Nv;case 35664:return zv;case 35665:return Fv;case 35666:return kv;case 35674:return Ov;case 35675:return Bv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Kv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Qv}}var lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e_(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Ip(n,e){n.seq.push(e),n.map[e.id]=e}function t_(n,e,t){let i=n.name,s=i.length;for(cu.lastIndex=0;;){let o=cu.exec(i),r=cu.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Ip(t,l===void 0?new lu(a,n,e):new hu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new uu(a),Ip(t,u)),t=u}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);t_(o,r,this)}}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Pp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n_=37297,i_=0;function s_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}var Lp=new Qe;function r_(n){pt._getMatrix(Lp,pt.workingColorSpace,n);let e=`mat3( ${Lp.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case wo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+s_(n.getShaderSource(e),r)}else return s}function o_(n,e){let t=r_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a_(n,e){let t;switch(e){case Hf:t="Linear";break;case Gf:t="Reinhard";break;case Wf:t="Cineon";break;case Xf:t="ACESFilmic";break;case Yf:t="AgX";break;case Kf:t="Neutral";break;case qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new F;function c_(){pt.getLuminanceCoefficients(vl);let n=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function h_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function u_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function aa(n){return n!==""}function Up(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(d_,p_)}var f_=new Map;function p_(n,e){let t=ot[e];if(t===void 0){let i=f_.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return du(t)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(n){return n.replace(m_,g_)}function g_(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Fp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function x_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function y_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function v_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Xs:e="ENVMAP_MODE_REFRACTION";break}return e}function __(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uc:e="ENVMAP_BLENDING_MULTIPLY";break;case Bf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function M_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function S_(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=x_(t),l=y_(t),h=v_(t),u=__(t),f=M_(t),d=l_(t),g=h_(o),x=s.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),m.length>0&&(m+=`
`)):(p=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),m=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?ot.tonemapping_pars_fragment:"",t.toneMapping!==qi?a_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,o_("linearToOutputTexel",t.outputColorSpace),c_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),r=du(r),r=Up(r,t),r=Np(r,t),a=du(a),a=Up(a,t),a=Np(a,t),r=zp(r),a=zp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=M+p+r,y=M+m+a,E=Pp(s,s.VERTEX_SHADER,_),T=Pp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(U){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(E).trim(),V=s.getShaderInfoLog(T).trim(),Q=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,T);else{let P=Dp(s,E,"vertex"),N=Dp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+B+`
`+P+`
`+N)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||V==="")&&(K=!1);K&&(U.diagnostics={runnable:Q,programLog:B,vertexShader:{log:H,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(E),s.deleteShader(T),b=new $r(s,x),w=u_(s,x)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,n_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var w_=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pu(e),t.set(e,i)),i}},pu=class{constructor(e){this.id=w_++,this.code=e,this.usedTimes=0}};function T_(n,e,t,i,s,o,r){let a=new Eo,c=new fu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,S,U,B,H){let V=B.fog,Q=H.geometry,K=w.isMeshStandardMaterial?B.environment:null,P=(w.isMeshStandardMaterial?t:e).get(w.envMap||K),N=P&&P.mapping===ea?P.image.height:null,z=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Y=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,te=Y!==void 0?Y.length:0,ue=0;Q.morphAttributes.position!==void 0&&(ue=1),Q.morphAttributes.normal!==void 0&&(ue=2),Q.morphAttributes.color!==void 0&&(ue=3);let re,L,C,oe;if(z){let tt=Si[z];re=tt.vertexShader,L=tt.fragmentShader}else re=w.vertexShader,L=w.fragmentShader,c.update(w),C=c.getVertexShaderID(w),oe=c.getFragmentShaderID(w);let ee=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),ze=H.isInstancedMesh===!0,le=H.isBatchedMesh===!0,Ue=!!w.map,O=!!w.matcap,J=!!P,D=!!w.aoMap,de=!!w.lightMap,he=!!w.bumpMap,ye=!!w.normalMap,fe=!!w.displacementMap,Ee=!!w.emissiveMap,we=!!w.metalnessMap,I=!!w.roughnessMap,v=w.anisotropy>0,k=w.clearcoat>0,G=w.dispersion>0,Z=w.iridescence>0,W=w.sheen>0,ce=w.transmission>0,xe=v&&!!w.anisotropyMap,ve=k&&!!w.clearcoatMap,Fe=k&&!!w.clearcoatNormalMap,me=k&&!!w.clearcoatRoughnessMap,Pe=Z&&!!w.iridescenceMap,qe=Z&&!!w.iridescenceThicknessMap,Ke=W&&!!w.sheenColorMap,Le=W&&!!w.sheenRoughnessMap,Je=!!w.specularMap,et=!!w.specularColorMap,st=!!w.specularIntensityMap,X=ce&&!!w.transmissionMap,Me=ce&&!!w.thicknessMap,ae=!!w.gradientMap,pe=!!w.alphaMap,Re=w.alphaTest>0,be=!!w.alphaHash,$e=!!w.extensions,ft=qi;w.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ft=n.toneMapping);let It={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:re,fragmentShader:L,defines:w.defines,customVertexShaderID:C,customFragmentShaderID:oe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:le,batchingColor:le&&H._colorsTexture!==null,instancing:ze,instancingColor:ze&&H.instanceColor!==null,instancingMorph:ze&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:sn,alphaToCoverage:!!w.alphaToCoverage,map:Ue,matcap:O,envMap:J,envMapMode:J&&P.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:de,bumpMap:he,normalMap:ye,displacementMap:f&&fe,emissiveMap:Ee,normalMapObjectSpace:ye&&w.normalMapType===Qf,normalMapTangentSpace:ye&&w.normalMapType===ml,metalnessMap:we,roughnessMap:I,anisotropy:v,anisotropyMap:xe,clearcoat:k,clearcoatMap:ve,clearcoatNormalMap:Fe,clearcoatRoughnessMap:me,dispersion:G,iridescence:Z,iridescenceMap:Pe,iridescenceThicknessMap:qe,sheen:W,sheenColorMap:Ke,sheenRoughnessMap:Le,specularMap:Je,specularColorMap:et,specularIntensityMap:st,transmission:ce,transmissionMap:X,thicknessMap:Me,gradientMap:ae,opaque:w.transparent===!1&&w.blending===Cs&&w.alphaToCoverage===!1,alphaMap:pe,alphaTest:Re,alphaHash:be,combine:w.combine,mapUv:Ue&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:de&&x(w.lightMap.channel),bumpMapUv:he&&x(w.bumpMap.channel),normalMapUv:ye&&x(w.normalMap.channel),displacementMapUv:fe&&x(w.displacementMap.channel),emissiveMapUv:Ee&&x(w.emissiveMap.channel),metalnessMapUv:we&&x(w.metalnessMap.channel),roughnessMapUv:I&&x(w.roughnessMap.channel),anisotropyMapUv:xe&&x(w.anisotropyMap.channel),clearcoatMapUv:ve&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(w.sheenRoughnessMap.channel),specularMapUv:Je&&x(w.specularMap.channel),specularColorMapUv:et&&x(w.specularColorMap.channel),specularIntensityMapUv:st&&x(w.specularIntensityMap.channel),transmissionMapUv:X&&x(w.transmissionMap.channel),thicknessMapUv:Me&&x(w.thicknessMap.channel),alphaMapUv:pe&&x(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(ye||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(Ue||pe),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ue&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===vt,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ft,flipSided:w.side===vn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:$e&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&w.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function m(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)S.push(U),S.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(M(S,w),_(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let S=g[w.type],U;if(S){let B=Si[S];U=dp.clone(B.uniforms)}else U=w.uniforms;return U}function E(w,S){let U;for(let B=0,H=h.length;B<H;B++){let V=h[B];if(V.cacheKey===S){U=V,++U.usedTimes;break}}return U===void 0&&(U=new S_(n,S,w,o),h.push(U)),U}function T(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function b(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:b}}function A_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function E_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function kp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Op(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(u,f,d,g,x,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){let m=r(u,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(u,f,d,g,x,p){let m=r(u,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||E_),i.length>1&&i.sort(f||kp),s.length>1&&s.sort(f||kp)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function b_(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new Op,n.set(i,[r])):s>=o.length?(r=new Op,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function R_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Oe};break;case"SpotLight":t={position:new F,direction:new F,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function C_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var I_=0;function P_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function L_(n){let e=new R_,t=C_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,o=new je,r=new je;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,M=0,_=0,y=0,E=0,T=0,A=0;l.sort(P_);for(let w=0,S=l.length;w<S;w++){let U=l[w],B=U.color,H=U.intensity,V=U.distance,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=B.r*H,u+=B.g*H,f+=B.b*H;else if(U.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(U.sh.coefficients[K],H);A++}else if(U.isDirectionalLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let P=U.shadow,N=t.get(U);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,i.directionalShadow[d]=N,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=U.shadow.matrix,M++}i.directional[d]=K,d++}else if(U.isSpotLight){let K=e.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(B).multiplyScalar(H),K.distance=V,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,i.spot[x]=K;let P=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,P.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[x]=P.matrix,U.castShadow){let N=t.get(U);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=Q,y++}x++}else if(U.isRectAreaLight){let K=e.get(U);K.color.copy(B).multiplyScalar(H),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),i.rectArea[p]=K,p++}else if(U.isPointLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let P=U.shadow,N=t.get(U);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,N.shadowCameraNear=P.camera.near,N.shadowCameraFar=P.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=U.shadow.matrix,_++}i.point[g]=K,g++}else if(U.isHemisphereLight){let K=e.get(U);K.skyColor.copy(U.color).multiplyScalar(H),K.groundColor.copy(U.groundColor).multiplyScalar(H),i.hemi[m]=K,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let b=i.hash;(b.directionalLength!==d||b.pointLength!==g||b.spotLength!==x||b.rectAreaLength!==p||b.hemiLength!==m||b.numDirectionalShadows!==M||b.numPointShadows!==_||b.numSpotShadows!==y||b.numSpotMaps!==E||b.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,b.directionalLength=d,b.pointLength=g,b.spotLength=x,b.rectAreaLength=p,b.hemiLength=m,b.numDirectionalShadows=M,b.numPointShadows=_,b.numSpotShadows=y,b.numSpotMaps=E,b.numLightProbes=A,i.version=I_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let _=l[m];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),r.identity(),o.copy(_.matrixWorld),o.premultiply(p),r.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Bp(n){let e=new L_(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function r(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function D_(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Bp(n),e.set(s,[a])):o>=r.length?(a=new Bp(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function z_(n,e,t){let i=new Or,s=new Se,o=new Se,r=new it,a=new xc({depthPacking:$f}),c=new yc,l={},h=t.maxTextureSize,u={[ri]:vn,[vn]:ri,[Ft]:Ft},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:U_,fragmentShader:N_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let m=this.type;this.render=function(T,A,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Xi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=m!==_i&&this.type===_i,V=m===_i&&this.type!==_i;for(let Q=0,K=T.length;Q<K;Q++){let P=T[Q],N=P.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let z=N.getFrameExtents();if(s.multiply(z),o.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/z.x),s.x=o.x*z.x,N.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/z.y),s.y=o.y*z.y,N.mapSize.y=o.y)),N.map===null||H===!0||V===!0){let te=this.type!==_i?{minFilter:nn,magFilter:nn}:{};N.map!==null&&N.map.dispose(),N.map=new An(s.x,s.y,te),N.map.texture.name=P.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let Y=N.getViewportCount();for(let te=0;te<Y;te++){let ue=N.getViewport(te);r.set(o.x*ue.x,o.y*ue.y,o.x*ue.z,o.y*ue.w),B.viewport(r),N.updateMatrices(P,te),i=N.getFrustum(),y(A,b,N.camera,P,this.type)}N.isPointLightShadow!==!0&&this.type===_i&&M(N,b),N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(w,S,U)};function M(T,A){let b=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new An(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,b,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,b,d,x,null)}function _(T,A,b,w){let S=null,U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)S=U;else if(S=b.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=S.uuid,H=A.uuid,V=l[B];V===void 0&&(V={},l[B]=V);let Q=V[H];Q===void 0&&(Q=S.clone(),V[H]=Q,A.addEventListener("dispose",E)),S=Q}if(S.visible=A.visible,S.wireframe=A.wireframe,w===_i?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=n.properties.get(S);B.light=b}return S}function y(T,A,b,w,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===_i)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let H=e.update(T),V=T.material;if(Array.isArray(V)){let Q=H.groups;for(let K=0,P=Q.length;K<P;K++){let N=Q[K],z=V[N.materialIndex];if(z&&z.visible){let Y=_(T,z,w,S);T.onBeforeShadow(n,T,A,b,H,Y,N),n.renderBufferDirect(b,null,H,Y,T,N),T.onAfterShadow(n,T,A,b,H,Y,N)}}}else if(V.visible){let Q=_(T,V,w,S);T.onBeforeShadow(n,T,A,b,H,Q,null),n.renderBufferDirect(b,null,H,Q,T,null),T.onAfterShadow(n,T,A,b,H,Q,null)}}let B=T.children;for(let H=0,V=B.length;H<V;H++)y(B[H],A,b,w,S)}function E(T){T.target.removeEventListener("dispose",E);for(let b in l){let w=l[b],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var F_={[bc]:Rc,[Cc]:Lc,[Ic]:Dc,[Is]:Pc,[Rc]:bc,[Lc]:Cc,[Dc]:Ic,[Pc]:Is};function k_(n,e){function t(){let X=!1,Me=new it,ae=null,pe=new it(0,0,0,0);return{setMask:function(Re){ae!==Re&&!X&&(n.colorMask(Re,Re,Re,Re),ae=Re)},setLocked:function(Re){X=Re},setClear:function(Re,be,$e,ft,It){It===!0&&(Re*=ft,be*=ft,$e*=ft),Me.set(Re,be,$e,ft),pe.equals(Me)===!1&&(n.clearColor(Re,be,$e,ft),pe.copy(Me))},reset:function(){X=!1,ae=null,pe.set(-1,0,0,0)}}}function i(){let X=!1,Me=!1,ae=null,pe=null,Re=null;return{setReversed:function(be){if(Me!==be){let $e=e.get("EXT_clip_control");Me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let ft=Re;Re=null,this.setClear(ft)}Me=be},getReversed:function(){return Me},setTest:function(be){be?ee(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(be){ae!==be&&!X&&(n.depthMask(be),ae=be)},setFunc:function(be){if(Me&&(be=F_[be]),pe!==be){switch(be){case bc:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Cc:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case Ic:n.depthFunc(n.EQUAL);break;case Pc:n.depthFunc(n.GEQUAL);break;case Lc:n.depthFunc(n.GREATER);break;case Dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=be}},setLocked:function(be){X=be},setClear:function(be){Re!==be&&(Me&&(be=1-be),n.clearDepth(be),Re=be)},reset:function(){X=!1,ae=null,pe=null,Re=null,Me=!1}}}function s(){let X=!1,Me=null,ae=null,pe=null,Re=null,be=null,$e=null,ft=null,It=null;return{setTest:function(tt){X||(tt?ee(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(tt){Me!==tt&&!X&&(n.stencilMask(tt),Me=tt)},setFunc:function(tt,Mn,_t){(ae!==tt||pe!==Mn||Re!==_t)&&(n.stencilFunc(tt,Mn,_t),ae=tt,pe=Mn,Re=_t)},setOp:function(tt,Mn,_t){(be!==tt||$e!==Mn||ft!==_t)&&(n.stencilOp(tt,Mn,_t),be=tt,$e=Mn,ft=_t)},setLocked:function(tt){X=tt},setClear:function(tt){It!==tt&&(n.clearStencil(tt),It=tt)},reset:function(){X=!1,Me=null,ae=null,pe=null,Re=null,be=null,$e=null,ft=null,It=null}}}let o=new t,r=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,M=null,_=null,y=null,E=null,T=null,A=new Oe(0,0,0),b=0,w=!1,S=null,U=null,B=null,H=null,V=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,P=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(N)[1]),K=P>=1):N.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),K=P>=2);let z=null,Y={},te=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),re=new it().fromArray(te),L=new it().fromArray(ue);function C(X,Me,ae,pe){let Re=new Uint8Array(4),be=n.createTexture();n.bindTexture(X,be),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ae;$e++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(Me+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return be}let oe={};oe[n.TEXTURE_2D]=C(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=C(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=C(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=C(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),r.setFunc(Is),he(!1),ye(Dh),ee(n.CULL_FACE),D(Xi);function ee(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function ge(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function ze(X,Me){return u[X]!==Me?(n.bindFramebuffer(X,Me),u[X]=Me,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Me),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function le(X,Me){let ae=d,pe=!1;if(X){ae=f.get(Me),ae===void 0&&(ae=[],f.set(Me,ae));let Re=X.textures;if(ae.length!==Re.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let be=0,$e=Re.length;be<$e;be++)ae[be]=n.COLOR_ATTACHMENT0+be;ae.length=Re.length,pe=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ae)}function Ue(X){return g!==X?(n.useProgram(X),g=X,!0):!1}let O={[hs]:n.FUNC_ADD,[wf]:n.FUNC_SUBTRACT,[Tf]:n.FUNC_REVERSE_SUBTRACT};O[Af]=n.MIN,O[Ef]=n.MAX;let J={[bf]:n.ZERO,[Rf]:n.ONE,[Cf]:n.SRC_COLOR,[tc]:n.SRC_ALPHA,[Nf]:n.SRC_ALPHA_SATURATE,[Df]:n.DST_COLOR,[Pf]:n.DST_ALPHA,[If]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[Uf]:n.ONE_MINUS_DST_COLOR,[Lf]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[Ff]:n.ONE_MINUS_CONSTANT_COLOR,[kf]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function D(X,Me,ae,pe,Re,be,$e,ft,It,tt){if(X===Xi){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&(ee(n.BLEND),x=!0),X!==Sf){if(X!==p||tt!==w){if((m!==hs||y!==hs)&&(n.blendEquation(n.FUNC_ADD),m=hs,y=hs),tt)switch(X){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,_=null,E=null,T=null,A.set(0,0,0),b=0,p=X,w=tt}return}Re=Re||Me,be=be||ae,$e=$e||pe,(Me!==m||Re!==y)&&(n.blendEquationSeparate(O[Me],O[Re]),m=Me,y=Re),(ae!==M||pe!==_||be!==E||$e!==T)&&(n.blendFuncSeparate(J[ae],J[pe],J[be],J[$e]),M=ae,_=pe,E=be,T=$e),(ft.equals(A)===!1||It!==b)&&(n.blendColor(ft.r,ft.g,ft.b,It),A.copy(ft),b=It),p=X,w=!1}function de(X,Me){X.side===Ft?ge(n.CULL_FACE):ee(n.CULL_FACE);let ae=X.side===vn;Me&&(ae=!ae),he(ae),X.blending===Cs&&X.transparent===!1?D(Xi):D(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),o.setMask(X.colorWrite);let pe=X.stencilWrite;a.setTest(pe),pe&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ee(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(X){S!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),S=X)}function ye(X){X!==vf?(ee(n.CULL_FACE),X!==U&&(X===Dh?n.cullFace(n.BACK):X===_f?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),U=X}function fe(X){X!==B&&(K&&n.lineWidth(X),B=X)}function Ee(X,Me,ae){X?(ee(n.POLYGON_OFFSET_FILL),(H!==Me||V!==ae)&&(n.polygonOffset(Me,ae),H=Me,V=ae)):ge(n.POLYGON_OFFSET_FILL)}function we(X){X?ee(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function I(X){X===void 0&&(X=n.TEXTURE0+Q-1),z!==X&&(n.activeTexture(X),z=X)}function v(X,Me,ae){ae===void 0&&(z===null?ae=n.TEXTURE0+Q-1:ae=z);let pe=Y[ae];pe===void 0&&(pe={type:void 0,texture:void 0},Y[ae]=pe),(pe.type!==X||pe.texture!==Me)&&(z!==ae&&(n.activeTexture(ae),z=ae),n.bindTexture(X,Me||oe[X]),pe.type=X,pe.texture=Me)}function k(){let X=Y[z];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function G(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function W(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qe(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ke(X){re.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),re.copy(X))}function Le(X){L.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),L.copy(X))}function Je(X,Me){let ae=l.get(Me);ae===void 0&&(ae=new WeakMap,l.set(Me,ae));let pe=ae.get(X);pe===void 0&&(pe=n.getUniformBlockIndex(Me,X.name),ae.set(X,pe))}function et(X,Me){let pe=l.get(Me).get(X);c.get(Me)!==pe&&(n.uniformBlockBinding(Me,pe,X.__bindingPointIndex),c.set(Me,pe))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,Y={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,M=null,_=null,y=null,E=null,T=null,A=new Oe(0,0,0),b=0,w=!1,S=null,U=null,B=null,H=null,V=null,re.set(0,0,n.canvas.width,n.canvas.height),L.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ee,disable:ge,bindFramebuffer:ze,drawBuffers:le,useProgram:Ue,setBlending:D,setMaterial:de,setFlipSided:he,setCullFace:ye,setLineWidth:fe,setPolygonOffset:Ee,setScissorTest:we,activeTexture:I,bindTexture:v,unbindTexture:k,compressedTexImage2D:G,compressedTexImage3D:Z,texImage2D:Pe,texImage3D:qe,updateUBOMapping:Je,uniformBlockBinding:et,texStorage2D:Fe,texStorage3D:me,texSubImage2D:W,texSubImage3D:ce,compressedTexSubImage2D:xe,compressedTexSubImage3D:ve,scissor:Ke,viewport:Le,reset:st}}function O_(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,v){return d?new OffscreenCanvas(I,v):Lr("canvas")}function x(I,v,k){let G=1,Z=we(I);if((Z.width>k||Z.height>k)&&(G=k/Math.max(Z.width,Z.height)),G<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let W=Math.floor(G*Z.width),ce=Math.floor(G*Z.height);u===void 0&&(u=g(W,ce));let xe=v?g(W,ce):u;return xe.width=W,xe.height=ce,xe.getContext("2d").drawImage(I,0,0,W,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+ce+")."),xe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,v,k,G,Z=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let W=v;if(v===n.RED&&(k===n.FLOAT&&(W=n.R32F),k===n.HALF_FLOAT&&(W=n.R16F),k===n.UNSIGNED_BYTE&&(W=n.R8)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.R8UI),k===n.UNSIGNED_SHORT&&(W=n.R16UI),k===n.UNSIGNED_INT&&(W=n.R32UI),k===n.BYTE&&(W=n.R8I),k===n.SHORT&&(W=n.R16I),k===n.INT&&(W=n.R32I)),v===n.RG&&(k===n.FLOAT&&(W=n.RG32F),k===n.HALF_FLOAT&&(W=n.RG16F),k===n.UNSIGNED_BYTE&&(W=n.RG8)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RG8UI),k===n.UNSIGNED_SHORT&&(W=n.RG16UI),k===n.UNSIGNED_INT&&(W=n.RG32UI),k===n.BYTE&&(W=n.RG8I),k===n.SHORT&&(W=n.RG16I),k===n.INT&&(W=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RGB8UI),k===n.UNSIGNED_SHORT&&(W=n.RGB16UI),k===n.UNSIGNED_INT&&(W=n.RGB32UI),k===n.BYTE&&(W=n.RGB8I),k===n.SHORT&&(W=n.RGB16I),k===n.INT&&(W=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),k===n.UNSIGNED_INT&&(W=n.RGBA32UI),k===n.BYTE&&(W=n.RGBA8I),k===n.SHORT&&(W=n.RGBA16I),k===n.INT&&(W=n.RGBA32I)),v===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),v===n.RGBA){let ce=Z?wo:pt.getTransfer(G);k===n.FLOAT&&(W=n.RGBA32F),k===n.HALF_FLOAT&&(W=n.RGBA16F),k===n.UNSIGNED_BYTE&&(W=ce===vt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function y(I,v){let k;return I?v===null||v===fs||v===Ys?k=n.DEPTH24_STENCIL8:v===qn?k=n.DEPTH32F_STENCIL8:v===Yr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fs||v===Ys?k=n.DEPTH_COMPONENT24:v===qn?k=n.DEPTH_COMPONENT32F:v===Yr&&(k=n.DEPTH_COMPONENT16),k}function E(I,v){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==zt?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function T(I){let v=I.target;v.removeEventListener("dispose",T),b(v),v.isVideoTexture&&h.delete(v)}function A(I){let v=I.target;v.removeEventListener("dispose",A),S(v)}function b(I){let v=i.get(I);if(v.__webglInit===void 0)return;let k=I.source,G=f.get(k);if(G){let Z=G[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(I),Object.keys(G).length===0&&f.delete(k)}i.remove(I)}function w(I){let v=i.get(I);n.deleteTexture(v.__webglTexture);let k=I.source,G=f.get(k);delete G[v.__cacheKey],r.memory.textures--}function S(I){let v=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(v.__webglFramebuffer[G]))for(let Z=0;Z<v.__webglFramebuffer[G].length;Z++)n.deleteFramebuffer(v.__webglFramebuffer[G][Z]);else n.deleteFramebuffer(v.__webglFramebuffer[G]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[G])}else{if(Array.isArray(v.__webglFramebuffer))for(let G=0;G<v.__webglFramebuffer.length;G++)n.deleteFramebuffer(v.__webglFramebuffer[G]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let G=0;G<v.__webglColorRenderbuffer.length;G++)v.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[G]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=I.textures;for(let G=0,Z=k.length;G<Z;G++){let W=i.get(k[G]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),r.memory.textures--),i.remove(k[G])}i.remove(I)}let U=0;function B(){U=0}function H(){let I=U;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function V(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function Q(I,v){let k=i.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let G=I.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(k,I,v);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function K(I,v){let k=i.get(I);if(I.version>0&&k.__version!==I.version){L(k,I,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function P(I,v){let k=i.get(I);if(I.version>0&&k.__version!==I.version){L(k,I,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function N(I,v){let k=i.get(I);if(I.version>0&&k.__version!==I.version){C(k,I,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let z={[un]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[Pr]:n.MIRRORED_REPEAT},Y={[nn]:n.NEAREST,[zc]:n.NEAREST_MIPMAP_NEAREST,[qs]:n.NEAREST_MIPMAP_LINEAR,[zt]:n.LINEAR,[qr]:n.LINEAR_MIPMAP_NEAREST,[on]:n.LINEAR_MIPMAP_LINEAR},te={[ep]:n.NEVER,[op]:n.ALWAYS,[tp]:n.LESS,[Kh]:n.LEQUAL,[np]:n.EQUAL,[rp]:n.GEQUAL,[ip]:n.GREATER,[sp]:n.NOTEQUAL};function ue(I,v){if(v.type===qn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===zt||v.magFilter===qr||v.magFilter===qs||v.magFilter===on||v.minFilter===zt||v.minFilter===qr||v.minFilter===qs||v.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,z[v.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,z[v.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,z[v.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Y[v.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Y[v.minFilter]),v.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===nn||v.minFilter!==qs&&v.minFilter!==on||v.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function re(I,v){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",T));let G=v.source,Z=f.get(G);Z===void 0&&(Z={},f.set(G,Z));let W=V(v);if(W!==I.__cacheKey){Z[W]===void 0&&(Z[W]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,k=!0),Z[W].usedTimes++;let ce=Z[I.__cacheKey];ce!==void 0&&(Z[I.__cacheKey].usedTimes--,ce.usedTimes===0&&w(v)),I.__cacheKey=W,I.__webglTexture=Z[W].texture}return k}function L(I,v,k){let G=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(G=n.TEXTURE_3D);let Z=re(I,v),W=v.source;t.bindTexture(G,I.__webglTexture,n.TEXTURE0+k);let ce=i.get(W);if(W.version!==ce.__version||Z===!0){t.activeTexture(n.TEXTURE0+k);let xe=pt.getPrimaries(pt.workingColorSpace),ve=v.colorSpace===Yi?null:pt.getPrimaries(v.colorSpace),Fe=v.colorSpace===Yi||xe===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let me=x(v.image,!1,s.maxTextureSize);me=Ee(v,me);let Pe=o.convert(v.format,v.colorSpace),qe=o.convert(v.type),Ke=_(v.internalFormat,Pe,qe,v.colorSpace,v.isVideoTexture);ue(G,v);let Le,Je=v.mipmaps,et=v.isVideoTexture!==!0,st=ce.__version===void 0||Z===!0,X=W.dataReady,Me=E(v,me);if(v.isDepthTexture)Ke=y(v.format===Ps,v.type),st&&(et?t.texStorage2D(n.TEXTURE_2D,1,Ke,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ke,me.width,me.height,0,Pe,qe,null));else if(v.isDataTexture)if(Je.length>0){et&&st&&t.texStorage2D(n.TEXTURE_2D,Me,Ke,Je[0].width,Je[0].height);for(let ae=0,pe=Je.length;ae<pe;ae++)Le=Je[ae],et?X&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Le.width,Le.height,Pe,qe,Le.data):t.texImage2D(n.TEXTURE_2D,ae,Ke,Le.width,Le.height,0,Pe,qe,Le.data);v.generateMipmaps=!1}else et?(st&&t.texStorage2D(n.TEXTURE_2D,Me,Ke,me.width,me.height),X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me.width,me.height,Pe,qe,me.data)):t.texImage2D(n.TEXTURE_2D,0,Ke,me.width,me.height,0,Pe,qe,me.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){et&&st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ke,Je[0].width,Je[0].height,me.depth);for(let ae=0,pe=Je.length;ae<pe;ae++)if(Le=Je[ae],v.format!==kn)if(Pe!==null)if(et){if(X)if(v.layerUpdates.size>0){let Re=nu(Le.width,Le.height,v.format,v.type);for(let be of v.layerUpdates){let $e=Le.data.subarray(be*Re/Le.data.BYTES_PER_ELEMENT,(be+1)*Re/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,be,Le.width,Le.height,1,Pe,$e)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Le.width,Le.height,me.depth,Pe,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Ke,Le.width,Le.height,me.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Le.width,Le.height,me.depth,Pe,qe,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Ke,Le.width,Le.height,me.depth,0,Pe,qe,Le.data)}else{et&&st&&t.texStorage2D(n.TEXTURE_2D,Me,Ke,Je[0].width,Je[0].height);for(let ae=0,pe=Je.length;ae<pe;ae++)Le=Je[ae],v.format!==kn?Pe!==null?et?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Le.width,Le.height,Pe,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Ke,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?X&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Le.width,Le.height,Pe,qe,Le.data):t.texImage2D(n.TEXTURE_2D,ae,Ke,Le.width,Le.height,0,Pe,qe,Le.data)}else if(v.isDataArrayTexture)if(et){if(st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ke,me.width,me.height,me.depth),X)if(v.layerUpdates.size>0){let ae=nu(me.width,me.height,v.format,v.type);for(let pe of v.layerUpdates){let Re=me.data.subarray(pe*ae/me.data.BYTES_PER_ELEMENT,(pe+1)*ae/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,me.width,me.height,1,Pe,qe,Re)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Pe,qe,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,me.width,me.height,me.depth,0,Pe,qe,me.data);else if(v.isData3DTexture)et?(st&&t.texStorage3D(n.TEXTURE_3D,Me,Ke,me.width,me.height,me.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Pe,qe,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,me.width,me.height,me.depth,0,Pe,qe,me.data);else if(v.isFramebufferTexture){if(st)if(et)t.texStorage2D(n.TEXTURE_2D,Me,Ke,me.width,me.height);else{let ae=me.width,pe=me.height;for(let Re=0;Re<Me;Re++)t.texImage2D(n.TEXTURE_2D,Re,Ke,ae,pe,0,Pe,qe,null),ae>>=1,pe>>=1}}else if(Je.length>0){if(et&&st){let ae=we(Je[0]);t.texStorage2D(n.TEXTURE_2D,Me,Ke,ae.width,ae.height)}for(let ae=0,pe=Je.length;ae<pe;ae++)Le=Je[ae],et?X&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Pe,qe,Le):t.texImage2D(n.TEXTURE_2D,ae,Ke,Pe,qe,Le);v.generateMipmaps=!1}else if(et){if(st){let ae=we(me);t.texStorage2D(n.TEXTURE_2D,Me,Ke,ae.width,ae.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,qe,me)}else t.texImage2D(n.TEXTURE_2D,0,Ke,Pe,qe,me);p(v)&&m(G),ce.__version=W.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function C(I,v,k){if(v.image.length!==6)return;let G=re(I,v),Z=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let W=i.get(Z);if(Z.version!==W.__version||G===!0){t.activeTexture(n.TEXTURE0+k);let ce=pt.getPrimaries(pt.workingColorSpace),xe=v.colorSpace===Yi?null:pt.getPrimaries(v.colorSpace),ve=v.colorSpace===Yi||ce===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Fe=v.isCompressedTexture||v.image[0].isCompressedTexture,me=v.image[0]&&v.image[0].isDataTexture,Pe=[];for(let pe=0;pe<6;pe++)!Fe&&!me?Pe[pe]=x(v.image[pe],!0,s.maxCubemapSize):Pe[pe]=me?v.image[pe].image:v.image[pe],Pe[pe]=Ee(v,Pe[pe]);let qe=Pe[0],Ke=o.convert(v.format,v.colorSpace),Le=o.convert(v.type),Je=_(v.internalFormat,Ke,Le,v.colorSpace),et=v.isVideoTexture!==!0,st=W.__version===void 0||G===!0,X=Z.dataReady,Me=E(v,qe);ue(n.TEXTURE_CUBE_MAP,v);let ae;if(Fe){et&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Je,qe.width,qe.height);for(let pe=0;pe<6;pe++){ae=Pe[pe].mipmaps;for(let Re=0;Re<ae.length;Re++){let be=ae[Re];v.format!==kn?Ke!==null?et?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,0,0,be.width,be.height,Ke,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,Je,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,0,0,be.width,be.height,Ke,Le,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,Je,be.width,be.height,0,Ke,Le,be.data)}}}else{if(ae=v.mipmaps,et&&st){ae.length>0&&Me++;let pe=we(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Je,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(me){et?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Pe[pe].width,Pe[pe].height,Ke,Le,Pe[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Je,Pe[pe].width,Pe[pe].height,0,Ke,Le,Pe[pe].data);for(let Re=0;Re<ae.length;Re++){let $e=ae[Re].image[pe].image;et?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,0,0,$e.width,$e.height,Ke,Le,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,Je,$e.width,$e.height,0,Ke,Le,$e.data)}}else{et?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ke,Le,Pe[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Je,Ke,Le,Pe[pe]);for(let Re=0;Re<ae.length;Re++){let be=ae[Re];et?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,0,0,Ke,Le,be.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,Je,Ke,Le,be.image[pe])}}}p(v)&&m(n.TEXTURE_CUBE_MAP),W.__version=Z.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function oe(I,v,k,G,Z,W){let ce=o.convert(k.format,k.colorSpace),xe=o.convert(k.type),ve=_(k.internalFormat,ce,xe,k.colorSpace),Fe=i.get(v),me=i.get(k);if(me.__renderTarget=v,!Fe.__hasExternalTextures){let Pe=Math.max(1,v.width>>W),qe=Math.max(1,v.height>>W);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,W,ve,Pe,qe,v.depth,0,ce,xe,null):t.texImage2D(Z,W,ve,Pe,qe,0,ce,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ye(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,Z,me.__webglTexture,0,he(v)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,Z,me.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(I,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),v.depthBuffer){let G=v.depthTexture,Z=G&&G.isDepthTexture?G.type:null,W=y(v.stencilBuffer,Z),ce=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=he(v);ye(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,W,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,W,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,W,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,I)}else{let G=v.textures;for(let Z=0;Z<G.length;Z++){let W=G[Z],ce=o.convert(W.format,W.colorSpace),xe=o.convert(W.type),ve=_(W.internalFormat,ce,xe,W.colorSpace),Fe=he(v);k&&ye(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ve,v.width,v.height):ye(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,ve,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ve,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(v.depthTexture);G.__renderTarget=v,(!G.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Q(v.depthTexture,0);let Z=G.__webglTexture,W=he(v);if(v.depthTexture.format===Rs)ye(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(v.depthTexture.format===Ps)ye(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function ze(I){let v=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let G=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),G){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,G.removeEventListener("dispose",Z)};G.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=G}if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ge(v.__webglFramebuffer,I)}else if(k){v.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[G]),v.__webglDepthbuffer[G]===void 0)v.__webglDepthbuffer[G]=n.createRenderbuffer(),ee(v.__webglDepthbuffer[G],I,!1);else{let Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,W)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ee(v.__webglDepthbuffer,I,!1);else{let G=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(I,v,k){let G=i.get(I);v!==void 0&&oe(G.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ze(I)}function Ue(I){let v=I.texture,k=i.get(I),G=i.get(v);I.addEventListener("dispose",A);let Z=I.textures,W=I.isWebGLCubeRenderTarget===!0,ce=Z.length>1;if(ce||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=v.version,r.memory.textures++),W){k.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[xe]=[];for(let ve=0;ve<v.mipmaps.length;ve++)k.__webglFramebuffer[xe][ve]=n.createFramebuffer()}else k.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let xe=0;xe<v.mipmaps.length;xe++)k.__webglFramebuffer[xe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ce)for(let xe=0,ve=Z.length;xe<ve;xe++){let Fe=i.get(Z[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&ye(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xe=0;xe<Z.length;xe++){let ve=Z[xe];k.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[xe]);let Fe=o.convert(ve.format,ve.colorSpace),me=o.convert(ve.type),Pe=_(ve.internalFormat,Fe,me,ve.colorSpace,I.isXRRenderTarget===!0),qe=he(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,Pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,k.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),ue(n.TEXTURE_CUBE_MAP,v);for(let xe=0;xe<6;xe++)if(v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)oe(k.__webglFramebuffer[xe][ve],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ve);else oe(k.__webglFramebuffer[xe],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);p(v)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let xe=0,ve=Z.length;xe<ve;xe++){let Fe=Z[xe],me=i.get(Fe);t.bindTexture(n.TEXTURE_2D,me.__webglTexture),ue(n.TEXTURE_2D,Fe),oe(k.__webglFramebuffer,I,Fe,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),p(Fe)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,G.__webglTexture),ue(xe,v),v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)oe(k.__webglFramebuffer[ve],I,v,n.COLOR_ATTACHMENT0,xe,ve);else oe(k.__webglFramebuffer,I,v,n.COLOR_ATTACHMENT0,xe,0);p(v)&&m(xe),t.unbindTexture()}I.depthBuffer&&ze(I)}function O(I){let v=I.textures;for(let k=0,G=v.length;k<G;k++){let Z=v[k];if(p(Z)){let W=M(I),ce=i.get(Z).__webglTexture;t.bindTexture(W,ce),m(W),t.unbindTexture()}}}let J=[],D=[];function de(I){if(I.samples>0){if(ye(I)===!1){let v=I.textures,k=I.width,G=I.height,Z=n.COLOR_BUFFER_BIT,W=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(I),xe=v.length>1;if(xe)for(let ve=0;ve<v.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ve=0;ve<v.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[ve]);let Fe=i.get(v[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,k,G,0,0,k,G,Z,n.NEAREST),c===!0&&(J.length=0,D.length=0,J.push(n.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.resolveDepthBuffer===!1&&(J.push(W),D.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let ve=0;ve<v.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,ce.__webglColorRenderbuffer[ve]);let Fe=i.get(v[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let v=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function he(I){return Math.min(s.maxSamples,I.samples)}function ye(I){let v=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function fe(I){let v=r.render.frame;h.get(I)!==v&&(h.set(I,v),I.update())}function Ee(I,v){let k=I.colorSpace,G=I.format,Z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==sn&&k!==Yi&&(pt.getTransfer(k)===vt?(G!==kn||Z!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function we(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=Q,this.setTexture2DArray=K,this.setTexture3D=P,this.setTextureCube=N,this.rebindTextures=le,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ye}function B_(n,e){function t(i,s=Yi){let o,r=pt.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===Vh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===kn)return n.RGBA;if(i===Gh)return n.LUMINANCE;if(i===Wh)return n.LUMINANCE_ALPHA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Ps)return n.DEPTH_STENCIL;if(i===ps)return n.RED;if(i===Bc)return n.RED_INTEGER;if(i===Xh)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===sa)if(r===vt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ta)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ta)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===Wc||i===Xc||i===qc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Gc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yc||i===Kc||i===Zc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Yc||i===Kc)return r===vt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Zc)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jc||i===Jc||i===$c||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===jc)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jc)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return r===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ra||i===hl||i===ul)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===ra)return r===vt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qh||i===dl||i===fl||i===pl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===ra)return o.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Kt,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new wt({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Ni{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new mu,p=t.getContextAttributes(),m=null,M=null,_=[],y=[],E=new Se,T=null,A=new Wt;A.viewport=new it;let b=new Wt;b.viewport=new it;let w=[A,b],S=new Ac,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let C=_[L];return C===void 0&&(C=new Nr,_[L]=C),C.getTargetRaySpace()},this.getControllerGrip=function(L){let C=_[L];return C===void 0&&(C=new Nr,_[L]=C),C.getGripSpace()},this.getHand=function(L){let C=_[L];return C===void 0&&(C=new Nr,_[L]=C),C.getHandSpace()};function H(L){let C=y.indexOf(L.inputSource);if(C===-1)return;let oe=_[C];oe!==void 0&&(oe.update(L.inputSource,L.frame,l||r),oe.dispatchEvent({type:L.type,data:L.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let L=0;L<_.length;L++){let C=y[L];C!==null&&(y[L]=null,_[L].disconnect(C))}U=null,B=null,x.reset(),e.setRenderTarget(m),d=null,f=null,u=null,s=null,M=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){o=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ee=null,ge=null;p.depth&&(ge=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=p.stencil?Ps:Rs,ee=p.stencil?Ys:fs);let ze={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:o};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new An(f.textureWidth,f.textureHeight,{format:kn,type:Mi,depthTexture:new zo(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new An(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(L){for(let C=0;C<L.removed.length;C++){let oe=L.removed[C],ee=y.indexOf(oe);ee>=0&&(y[ee]=null,_[ee].disconnect(oe))}for(let C=0;C<L.added.length;C++){let oe=L.added[C],ee=y.indexOf(oe);if(ee===-1){for(let ze=0;ze<_.length;ze++)if(ze>=y.length){y.push(oe),ee=ze;break}else if(y[ze]===null){y[ze]=oe,ee=ze;break}if(ee===-1)break}let ge=_[ee];ge&&ge.connect(oe)}}let K=new F,P=new F;function N(L,C,oe){K.setFromMatrixPosition(C.matrixWorld),P.setFromMatrixPosition(oe.matrixWorld);let ee=K.distanceTo(P),ge=C.projectionMatrix.elements,ze=oe.projectionMatrix.elements,le=ge[14]/(ge[10]-1),Ue=ge[14]/(ge[10]+1),O=(ge[9]+1)/ge[5],J=(ge[9]-1)/ge[5],D=(ge[8]-1)/ge[0],de=(ze[8]+1)/ze[0],he=le*D,ye=le*de,fe=ee/(-D+de),Ee=fe*-D;if(C.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Ee),L.translateZ(fe),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ge[10]===-1)L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let we=le+fe,I=Ue+fe,v=he-Ee,k=ye+(ee-Ee),G=O*Ue/I*we,Z=J*Ue/I*we;L.projectionMatrix.makePerspective(v,k,G,Z,we,I),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function z(L,C){C===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(C.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let C=L.near,oe=L.far;x.texture!==null&&(x.depthNear>0&&(C=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),S.near=b.near=A.near=C,S.far=b.far=A.far=oe,(U!==S.near||B!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,B=S.far),A.layers.mask=L.layers.mask|2,b.layers.mask=L.layers.mask|4,S.layers.mask=A.layers.mask|b.layers.mask;let ee=L.parent,ge=S.cameras;z(S,ee);for(let ze=0;ze<ge.length;ze++)z(ge[ze],ee);ge.length===2?N(S,A,b):S.projectionMatrix.copy(A.projectionMatrix),Y(L,S,ee)};function Y(L,C,oe){oe===null?L.matrix.copy(C.matrixWorld):(L.matrix.copy(oe.matrixWorld),L.matrix.invert(),L.matrix.multiply(C.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Us*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(L){c=L,f!==null&&(f.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let te=null;function ue(L,C){if(h=C.getViewerPose(l||r),g=C,h!==null){let oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ee=!1;oe.length!==S.cameras.length&&(S.cameras.length=0,ee=!0);for(let le=0;le<oe.length;le++){let Ue=oe[le],O=null;if(d!==null)O=d.getViewport(Ue);else{let D=u.getViewSubImage(f,Ue);O=D.viewport,le===0&&(e.setRenderTargetTextures(M,D.colorTexture,f.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(M))}let J=w[le];J===void 0&&(J=new Wt,J.layers.enable(le),J.viewport=new it,w[le]=J),J.matrix.fromArray(Ue.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ue.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(O.x,O.y,O.width,O.height),le===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ee===!0&&S.cameras.push(J)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let le=u.getDepthInformation(oe[0]);le&&le.isValid&&le.texture&&x.init(e,le,s.renderState)}}for(let oe=0;oe<_.length;oe++){let ee=y[oe],ge=_[oe];ee!==null&&ge!==void 0&&ge.update(ee,C,l||r)}te&&te(L,C),C.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:C}),g=null}let re=new Vp;re.setAnimationLoop(ue),this.setAnimationLoop=function(L){te=L},this.dispose=function(){}}},Js=new Gn,G_=new je;function W_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,$h(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),_=M.envMap,y=M.envMapRotation;_&&(p.envMap.value=_,Js.copy(y),Js.x*=-1,Js.y*=-1,Js.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),p.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Js)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X_(n,e,t,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let y=_.program;i.uniformBlockBinding(M,y)}function l(M,_){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",p));let E=_.program;i.updateUBOMapping(M,E);let T=e.render.frame;o[M.id]!==T&&(f(M),o[M.id]=T)}function h(M){let _=u();M.__bindingPointIndex=_;let y=n.createBuffer(),E=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=s[M.id],y=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,A=y.length;T<A;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,S=b.length;w<S;w++){let U=b[w];if(d(U,T,w,E)===!0){let B=U.__offset,H=Array.isArray(U.value)?U.value:[U.value],V=0;for(let Q=0;Q<H.length;Q++){let K=H[Q],P=x(K);typeof K=="number"||typeof K=="boolean"?(U.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,B+V,U.__data)):K.isMatrix3?(U.__data[0]=K.elements[0],U.__data[1]=K.elements[1],U.__data[2]=K.elements[2],U.__data[3]=0,U.__data[4]=K.elements[3],U.__data[5]=K.elements[4],U.__data[6]=K.elements[5],U.__data[7]=0,U.__data[8]=K.elements[6],U.__data[9]=K.elements[7],U.__data[10]=K.elements[8],U.__data[11]=0):(K.toArray(U.__data,V),V+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,_,y,E){let T=M.value,A=_+"_"+y;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{let b=E[A];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return E[A]=T,!0}else if(b.equals(T)===!1)return b.copy(T),!0}return!1}function g(M){let _=M.uniforms,y=0,E=16;for(let A=0,b=_.length;A<b;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,U=w.length;S<U;S++){let B=w[S],H=Array.isArray(B.value)?B.value:[B.value];for(let V=0,Q=H.length;V<Q;V++){let K=H[V],P=x(K),N=y%E,z=N%P.boundary,Y=N+z;y+=z,Y!==0&&E-Y<P.storage&&(y+=E-Y),B.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=P.storage}}}let T=y%E;return T>0&&(y+=E-T),M.__size=y,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){let _=M.target;_.removeEventListener("dispose",p);let y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}var Ml=class{constructor(e={}){let{canvas:t=ap(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=qi,this.toneMappingExposure=1;let y=this,E=!1,T=0,A=0,b=null,w=-1,S=null,U=new it,B=new it,H=null,V=new Oe(0),Q=0,K=t.width,P=t.height,N=1,z=null,Y=null,te=new it(0,0,K,P),ue=new it(0,0,K,P),re=!1,L=new Or,C=!1,oe=!1;this.transmissionResolutionScale=1;let ee=new je,ge=new je,ze=new F,le=new it,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function J(){return b===null?N:1}let D=i;function de(R,j){return t.getContext(R,j)}try{let R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ec}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),D===null){let j="webgl2";if(D=de(j,R),D===null)throw de(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let he,ye,fe,Ee,we,I,v,k,G,Z,W,ce,xe,ve,Fe,me,Pe,qe,Ke,Le,Je,et,st,X;function Me(){he=new lv(D),he.init(),et=new B_(D,he),ye=new nv(D,he,e,et),fe=new k_(D,he),ye.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),Ee=new dv(D),we=new A_,I=new O_(D,he,fe,we,ye,et,Ee),v=new sv(y),k=new cv(y),G=new yx(D),st=new ev(D,G),Z=new hv(D,G,Ee,st),W=new pv(D,Z,G,Ee),Ke=new fv(D,ye,I),me=new iv(we),ce=new T_(y,v,k,he,ye,st,me),xe=new W_(y,we),ve=new b_,Fe=new D_(he),qe=new Qy(y,v,k,fe,W,d,c),Pe=new z_(y,W,ye),X=new X_(D,Ee,ye,fe),Le=new tv(D,he,Ee),Je=new uv(D,he,Ee),Ee.programs=ce.programs,y.capabilities=ye,y.extensions=he,y.properties=we,y.renderLists=ve,y.shadowMap=Pe,y.state=fe,y.info=Ee}Me();let ae=new gu(y,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=he.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=he.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(K,P,!1))},this.getSize=function(R){return R.set(K,P)},this.setSize=function(R,j,ie=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,P=j,t.width=Math.floor(R*N),t.height=Math.floor(j*N),ie===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(K*N,P*N).floor()},this.setDrawingBufferSize=function(R,j,ie){K=R,P=j,N=ie,t.width=Math.floor(R*ie),t.height=Math.floor(j*ie),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy(te)},this.setViewport=function(R,j,ie,se){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,j,ie,se),fe.viewport(U.copy(te).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(ue)},this.setScissor=function(R,j,ie,se){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,j,ie,se),fe.scissor(B.copy(ue).multiplyScalar(N).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){fe.setScissorTest(re=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,ie=!0){let se=0;if(R){let $=!1;if(b!==null){let _e=b.texture.format;$=_e===Hc||_e===Vc||_e===Bc}if($){let _e=b.texture.type,Ce=_e===Mi||_e===fs||_e===Yr||_e===Ys||_e===kc||_e===Oc,Ne=qe.getClearColor(),Ae=qe.getClearAlpha(),ke=Ne.r,Ye=Ne.g,He=Ne.b;Ce?(g[0]=ke,g[1]=Ye,g[2]=He,g[3]=Ae,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=ke,x[1]=Ye,x[2]=He,x[3]=Ae,D.clearBufferiv(D.COLOR,0,x))}else se|=D.COLOR_BUFFER_BIT}j&&(se|=D.DEPTH_BUFFER_BIT),ie&&(se|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),qe.dispose(),ve.dispose(),Fe.dispose(),we.dispose(),v.dispose(),k.dispose(),W.dispose(),st.dispose(),X.dispose(),ce.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",In),ae.removeEventListener("sessionend",Jn),$n.stop()};function pe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=Ee.autoReset,j=Pe.enabled,ie=Pe.autoUpdate,se=Pe.needsUpdate,$=Pe.type;Me(),Ee.autoReset=R,Pe.enabled=j,Pe.autoUpdate=ie,Pe.needsUpdate=se,Pe.type=$}function be(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $e(R){let j=R.target;j.removeEventListener("dispose",$e),ft(j)}function ft(R){It(R),we.remove(R)}function It(R){let j=we.get(R).programs;j!==void 0&&(j.forEach(function(ie){ce.releaseProgram(ie)}),R.isShaderMaterial&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,ie,se,$,_e){j===null&&(j=Ue);let Ce=$.isMesh&&$.matrixWorld.determinant()<0,Ne=$i(R,j,ie,se,$);fe.setMaterial(se,Ce);let Ae=ie.index,ke=1;if(se.wireframe===!0){if(Ae=Z.getWireframeAttribute(ie),Ae===void 0)return;ke=2}let Ye=ie.drawRange,He=ie.attributes.position,lt=Ye.start*ke,gt=(Ye.start+Ye.count)*ke;_e!==null&&(lt=Math.max(lt,_e.start*ke),gt=Math.min(gt,(_e.start+_e.count)*ke)),Ae!==null?(lt=Math.max(lt,0),gt=Math.min(gt,Ae.count)):He!=null&&(lt=Math.max(lt,0),gt=Math.min(gt,He.count));let Rt=gt-lt;if(Rt<0||Rt===1/0)return;st.setup($,se,Ne,ie,Ae);let Ct,rt=Le;if(Ae!==null&&(Ct=G.get(Ae),rt=Je,rt.setIndex(Ct)),$.isMesh)se.wireframe===!0?(fe.setLineWidth(se.wireframeLinewidth*J()),rt.setMode(D.LINES)):rt.setMode(D.TRIANGLES);else if($.isLine){let Ge=se.linewidth;Ge===void 0&&(Ge=1),fe.setLineWidth(Ge*J()),$.isLineSegments?rt.setMode(D.LINES):$.isLineLoop?rt.setMode(D.LINE_LOOP):rt.setMode(D.LINE_STRIP)}else $.isPoints?rt.setMode(D.POINTS):$.isSprite&&rt.setMode(D.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))rt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ge=$._multiDrawStarts,Pt=$._multiDrawCounts,ht=$._multiDrawCount,Pn=Ae?G.get(Ae).bytesPerElement:1,li=we.get(se).currentProgram.getUniforms();for(let qt=0;qt<ht;qt++)li.setValue(D,"_gl_DrawID",qt),rt.render(Ge[qt]/Pn,Pt[qt])}else if($.isInstancedMesh)rt.renderInstances(lt,Rt,$.count);else if(ie.isInstancedBufferGeometry){let Ge=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Pt=Math.min(ie.instanceCount,Ge);rt.renderInstances(lt,Rt,Pt)}else rt.render(lt,Rt)};function tt(R,j,ie){R.transparent===!0&&R.side===Ft&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,Sn(R,j,ie),R.side=ri,R.needsUpdate=!0,Sn(R,j,ie),R.side=Ft):Sn(R,j,ie)}this.compile=function(R,j,ie=null){ie===null&&(ie=R),m=Fe.get(ie),m.init(j),_.push(m),ie.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),R!==ie&&R.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let se=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let _e=$.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let Ne=_e[Ce];tt(Ne,ie,$),se.add(Ne)}else tt(_e,ie,$),se.add(_e)}),m=_.pop(),se},this.compileAsync=function(R,j,ie=null){let se=this.compile(R,j,ie);return new Promise($=>{function _e(){if(se.forEach(function(Ce){we.get(Ce).currentProgram.isReady()&&se.delete(Ce)}),se.size===0){$(R);return}setTimeout(_e,10)}he.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Mn=null;function _t(R){Mn&&Mn(R)}function In(){$n.stop()}function Jn(){$n.start()}let $n=new Vp;$n.setAnimationLoop(_t),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(R){Mn=R,ae.setAnimationLoop(R),R===null?$n.stop():$n.start()},ae.addEventListener("sessionstart",In),ae.addEventListener("sessionend",Jn),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(j),j=ae.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,j,b),m=Fe.get(R,_.length),m.init(j),_.push(m),ge.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),L.setFromProjectionMatrix(ge),oe=this.localClippingEnabled,C=me.init(this.clippingPlanes,oe),p=ve.get(R,M.length),p.init(),M.push(p),ae.enabled===!0&&ae.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&hr(_e,j,-1/0,y.sortObjects)}hr(R,j,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(z,Y),O=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,O&&qe.addToRenderList(p,R),this.info.render.frame++,C===!0&&me.beginShadows();let ie=m.state.shadowsArray;Pe.render(ie,R,j),C===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=p.opaque,$=p.transmissive;if(m.setupLights(),j.isArrayCamera){let _e=j.cameras;if($.length>0)for(let Ce=0,Ne=_e.length;Ce<Ne;Ce++){let Ae=_e[Ce];an(se,$,R,Ae)}O&&qe.render(R);for(let Ce=0,Ne=_e.length;Ce<Ne;Ce++){let Ae=_e[Ce];ci(p,R,Ae,Ae.viewport)}}else $.length>0&&an(se,$,R,j),O&&qe.render(R),ci(p,R,j);b!==null&&A===0&&(I.updateMultisampleRenderTarget(b),I.updateRenderTargetMipmap(b)),R.isScene===!0&&R.onAfterRender(y,R,j),st.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],C===!0&&me.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function hr(R,j,ie,se){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||L.intersectsSprite(R)){se&&le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ge);let Ce=W.update(R),Ne=R.material;Ne.visible&&p.push(R,Ce,Ne,ie,le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||L.intersectsObject(R))){let Ce=W.update(R),Ne=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),le.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),le.copy(Ce.boundingSphere.center)),le.applyMatrix4(R.matrixWorld).applyMatrix4(ge)),Array.isArray(Ne)){let Ae=Ce.groups;for(let ke=0,Ye=Ae.length;ke<Ye;ke++){let He=Ae[ke],lt=Ne[He.materialIndex];lt&&lt.visible&&p.push(R,Ce,lt,ie,le.z,He)}}else Ne.visible&&p.push(R,Ce,Ne,ie,le.z,null)}}let _e=R.children;for(let Ce=0,Ne=_e.length;Ce<Ne;Ce++)hr(_e[Ce],j,ie,se)}function ci(R,j,ie,se){let $=R.opaque,_e=R.transmissive,Ce=R.transparent;m.setupLightsView(ie),C===!0&&me.setGlobalState(y.clippingPlanes,ie),se&&fe.viewport(U.copy(se)),$.length>0&&Qn($,j,ie),_e.length>0&&Qn(_e,j,ie),Ce.length>0&&Qn(Ce,j,ie),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function an(R,j,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new An(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Kr:Mi,minFilter:on,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let _e=m.state.transmissionRenderTarget[se.id],Ce=se.viewport||U;_e.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget();y.setRenderTarget(_e),y.getClearColor(V),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),O&&qe.render(ie);let Ae=y.toneMapping;y.toneMapping=qi;let ke=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),C===!0&&me.setGlobalState(y.clippingPlanes,se),Qn(R,ie,se),I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let He=0,lt=j.length;He<lt;He++){let gt=j[He],Rt=gt.object,Ct=gt.geometry,rt=gt.material,Ge=gt.group;if(rt.side===Ft&&Rt.layers.test(se.layers)){let Pt=rt.side;rt.side=vn,rt.needsUpdate=!0,Ji(Rt,ie,se,Ct,rt,Ge),rt.side=Pt,rt.needsUpdate=!0,Ye=!0}}Ye===!0&&(I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e))}y.setRenderTarget(Ne),y.setClearColor(V,Q),ke!==void 0&&(se.viewport=ke),y.toneMapping=Ae}function Qn(R,j,ie){let se=j.isScene===!0?j.overrideMaterial:null;for(let $=0,_e=R.length;$<_e;$++){let Ce=R[$],Ne=Ce.object,Ae=Ce.geometry,ke=se===null?Ce.material:se,Ye=Ce.group;Ne.layers.test(ie.layers)&&Ji(Ne,j,ie,Ae,ke,Ye)}}function Ji(R,j,ie,se,$,_e){R.onBeforeRender(y,j,ie,se,$,_e),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(y,j,ie,se,R,_e),$.transparent===!0&&$.side===Ft&&$.forceSinglePass===!1?($.side=vn,$.needsUpdate=!0,y.renderBufferDirect(ie,j,se,$,R,_e),$.side=ri,$.needsUpdate=!0,y.renderBufferDirect(ie,j,se,$,R,_e),$.side=Ft):y.renderBufferDirect(ie,j,se,$,R,_e),R.onAfterRender(y,j,ie,se,$,_e)}function Sn(R,j,ie){j.isScene!==!0&&(j=Ue);let se=we.get(R),$=m.state.lights,_e=m.state.shadowsArray,Ce=$.state.version,Ne=ce.getParameters(R,$.state,_e,j,ie),Ae=ce.getProgramCacheKey(Ne),ke=se.programs;se.environment=R.isMeshStandardMaterial?j.environment:null,se.fog=j.fog,se.envMap=(R.isMeshStandardMaterial?k:v).get(R.envMap||se.environment),se.envMapRotation=se.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",$e),ke=new Map,se.programs=ke);let Ye=ke.get(Ae);if(Ye!==void 0){if(se.currentProgram===Ye&&se.lightsStateVersion===Ce)return vs(R,Ne),Ye}else Ne.uniforms=ce.getUniforms(R),R.onBeforeCompile(Ne,y),Ye=ce.acquireProgram(Ne,Ae),ke.set(Ae,Ye),se.uniforms=Ne.uniforms;let He=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=me.uniform),vs(R,Ne),se.needsLights=Qi(R),se.lightsStateVersion=Ce,se.needsLights&&(He.ambientLightColor.value=$.state.ambient,He.lightProbe.value=$.state.probe,He.directionalLights.value=$.state.directional,He.directionalLightShadows.value=$.state.directionalShadow,He.spotLights.value=$.state.spot,He.spotLightShadows.value=$.state.spotShadow,He.rectAreaLights.value=$.state.rectArea,He.ltc_1.value=$.state.rectAreaLTC1,He.ltc_2.value=$.state.rectAreaLTC2,He.pointLights.value=$.state.point,He.pointLightShadows.value=$.state.pointShadow,He.hemisphereLights.value=$.state.hemi,He.directionalShadowMap.value=$.state.directionalShadowMap,He.directionalShadowMatrix.value=$.state.directionalShadowMatrix,He.spotShadowMap.value=$.state.spotShadowMap,He.spotLightMatrix.value=$.state.spotLightMatrix,He.spotLightMap.value=$.state.spotLightMap,He.pointShadowMap.value=$.state.pointShadowMap,He.pointShadowMatrix.value=$.state.pointShadowMatrix),se.currentProgram=Ye,se.uniformsList=null,Ye}function wn(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=$r.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function vs(R,j){let ie=we.get(R);ie.outputColorSpace=j.outputColorSpace,ie.batching=j.batching,ie.batchingColor=j.batchingColor,ie.instancing=j.instancing,ie.instancingColor=j.instancingColor,ie.instancingMorph=j.instancingMorph,ie.skinning=j.skinning,ie.morphTargets=j.morphTargets,ie.morphNormals=j.morphNormals,ie.morphColors=j.morphColors,ie.morphTargetsCount=j.morphTargetsCount,ie.numClippingPlanes=j.numClippingPlanes,ie.numIntersection=j.numClipIntersection,ie.vertexAlphas=j.vertexAlphas,ie.vertexTangents=j.vertexTangents,ie.toneMapping=j.toneMapping}function $i(R,j,ie,se,$){j.isScene!==!0&&(j=Ue),I.resetTextureUnits();let _e=j.fog,Ce=se.isMeshStandardMaterial?j.environment:null,Ne=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:sn,Ae=(se.isMeshStandardMaterial?k:v).get(se.envMap||Ce),ke=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ye=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),He=!!ie.morphAttributes.position,lt=!!ie.morphAttributes.normal,gt=!!ie.morphAttributes.color,Rt=qi;se.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let Ct=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,rt=Ct!==void 0?Ct.length:0,Ge=we.get(se),Pt=m.state.lights;if(C===!0&&(oe===!0||R!==S)){let Jt=R===S&&se.id===w;me.setState(se,R,Jt)}let ht=!1;se.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Pt.state.version||Ge.outputColorSpace!==Ne||$.isBatchedMesh&&Ge.batching===!1||!$.isBatchedMesh&&Ge.batching===!0||$.isBatchedMesh&&Ge.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ge.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ge.instancing===!1||!$.isInstancedMesh&&Ge.instancing===!0||$.isSkinnedMesh&&Ge.skinning===!1||!$.isSkinnedMesh&&Ge.skinning===!0||$.isInstancedMesh&&Ge.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ge.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ge.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ge.instancingMorph===!1&&$.morphTexture!==null||Ge.envMap!==Ae||se.fog===!0&&Ge.fog!==_e||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==me.numPlanes||Ge.numIntersection!==me.numIntersection)||Ge.vertexAlphas!==ke||Ge.vertexTangents!==Ye||Ge.morphTargets!==He||Ge.morphNormals!==lt||Ge.morphColors!==gt||Ge.toneMapping!==Rt||Ge.morphTargetsCount!==rt)&&(ht=!0):(ht=!0,Ge.__version=se.version);let Pn=Ge.currentProgram;ht===!0&&(Pn=Sn(se,j,$));let li=!1,qt=!1,We=!1,bt=Pn.getUniforms(),Tn=Ge.uniforms;if(fe.useProgram(Pn.program)&&(li=!0,qt=!0,We=!0),se.id!==w&&(w=se.id,qt=!0),li||S!==R){fe.buffers.depth.getReversed()?(ee.copy(R.projectionMatrix),lp(ee),hp(ee),bt.setValue(D,"projectionMatrix",ee)):bt.setValue(D,"projectionMatrix",R.projectionMatrix),bt.setValue(D,"viewMatrix",R.matrixWorldInverse);let cn=bt.map.cameraPosition;cn!==void 0&&cn.setValue(D,ze.setFromMatrixPosition(R.matrixWorld)),ye.logarithmicDepthBuffer&&bt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&bt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,qt=!0,We=!0)}if($.isSkinnedMesh){bt.setOptional(D,$,"bindMatrix"),bt.setOptional(D,$,"bindMatrixInverse");let Jt=$.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),bt.setValue(D,"boneTexture",Jt.boneTexture,I))}$.isBatchedMesh&&(bt.setOptional(D,$,"batchingTexture"),bt.setValue(D,"batchingTexture",$._matricesTexture,I),bt.setOptional(D,$,"batchingIdTexture"),bt.setValue(D,"batchingIdTexture",$._indirectTexture,I),bt.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&bt.setValue(D,"batchingColorTexture",$._colorsTexture,I));let mn=ie.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&Ke.update($,ie,Pn),(qt||Ge.receiveShadow!==$.receiveShadow)&&(Ge.receiveShadow=$.receiveShadow,bt.setValue(D,"receiveShadow",$.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Tn.envMap.value=Ae,Tn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&j.environment!==null&&(Tn.envMapIntensity.value=j.environmentIntensity),qt&&(bt.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&Fl(Tn,We),_e&&se.fog===!0&&xe.refreshFogUniforms(Tn,_e),xe.refreshMaterialUniforms(Tn,se,N,P,m.state.transmissionRenderTarget[R.id]),$r.upload(D,wn(Ge),Tn,I)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&($r.upload(D,wn(Ge),Tn,I),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&bt.setValue(D,"center",$.center),bt.setValue(D,"modelViewMatrix",$.modelViewMatrix),bt.setValue(D,"normalMatrix",$.normalMatrix),bt.setValue(D,"modelMatrix",$.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Jt=se.uniformsGroups;for(let cn=0,q=Jt.length;cn<q;cn++){let De=Jt[cn];X.update(De,Pn),X.bind(De,Pn)}}return Pn}function Fl(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Qi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(R,j,ie){we.get(R.texture).__webglTexture=j,we.get(R.depthTexture).__webglTexture=ie;let se=we.get(R);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=ie===void 0,se.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){let ie=we.get(R);ie.__webglFramebuffer=j,ie.__useDefaultFramebuffer=j===void 0};let co=D.createFramebuffer();this.setRenderTarget=function(R,j=0,ie=0){b=R,T=j,A=ie;let se=!0,$=null,_e=!1,Ce=!1;if(R){let Ae=we.get(R);if(Ae.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(D.FRAMEBUFFER,null),se=!1;else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Ae.__hasExternalTextures)I.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let He=R.depthTexture;if(Ae.__boundDepthTexture!==He){if(He!==null&&we.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ce=!0);let Ye=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[j])?$=Ye[j][ie]:$=Ye[j],_e=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?$=we.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?$=Ye[ie]:$=Ye,U.copy(R.viewport),B.copy(R.scissor),H=R.scissorTest}else U.copy(te).multiplyScalar(N).floor(),B.copy(ue).multiplyScalar(N).floor(),H=re;if(ie!==0&&($=co),fe.bindFramebuffer(D.FRAMEBUFFER,$)&&se&&fe.drawBuffers(R,$),fe.viewport(U),fe.scissor(B),fe.setScissorTest(H),_e){let Ae=we.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae.__webglTexture,ie)}else if(Ce){let Ae=we.get(R.texture),ke=j;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.__webglTexture,ie,ke)}else if(R!==null&&ie!==0){let Ae=we.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,ie)}w=-1},this.readRenderTargetPixels=function(R,j,ie,se,$,_e,Ce){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne){fe.bindFramebuffer(D.FRAMEBUFFER,Ne);try{let Ae=R.texture,ke=Ae.format,Ye=Ae.type;if(!ye.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-se&&ie>=0&&ie<=R.height-$&&D.readPixels(j,ie,se,$,et.convert(ke),et.convert(Ye),_e)}finally{let Ae=b!==null?we.get(b).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(R,j,ie,se,$,_e,Ce){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne){let Ae=R.texture,ke=Ae.format,Ye=Ae.type;if(!ye.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-se&&ie>=0&&ie<=R.height-$){fe.bindFramebuffer(D.FRAMEBUFFER,Ne);let He=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,He),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(j,ie,se,$,et.convert(ke),et.convert(Ye),0);let lt=b!==null?we.get(b).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,lt);let gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await cp(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,He),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.deleteBuffer(He),D.deleteSync(gt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,ie=0){R.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);let se=Math.pow(2,-ie),$=Math.floor(R.image.width*se),_e=Math.floor(R.image.height*se),Ce=j!==null?j.x:0,Ne=j!==null?j.y:0;I.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,Ce,Ne,$,_e),fe.unbindTexture()};let ur=D.createFramebuffer(),dr=D.createFramebuffer();this.copyTextureToTexture=function(R,j,ie=null,se=null,$=0,_e=null){R.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,R=arguments[1],j=arguments[2],_e=arguments[3]||0,ie=null),_e===null&&($!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=$,$=0):_e=0);let Ce,Ne,Ae,ke,Ye,He,lt,gt,Rt,Ct=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(ie!==null)Ce=ie.max.x-ie.min.x,Ne=ie.max.y-ie.min.y,Ae=ie.isBox3?ie.max.z-ie.min.z:1,ke=ie.min.x,Ye=ie.min.y,He=ie.isBox3?ie.min.z:0;else{let mn=Math.pow(2,-$);Ce=Math.floor(Ct.width*mn),Ne=Math.floor(Ct.height*mn),R.isDataArrayTexture?Ae=Ct.depth:R.isData3DTexture?Ae=Math.floor(Ct.depth*mn):Ae=1,ke=0,Ye=0,He=0}se!==null?(lt=se.x,gt=se.y,Rt=se.z):(lt=0,gt=0,Rt=0);let rt=et.convert(j.format),Ge=et.convert(j.type),Pt;j.isData3DTexture?(I.setTexture3D(j,0),Pt=D.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(I.setTexture2DArray(j,0),Pt=D.TEXTURE_2D_ARRAY):(I.setTexture2D(j,0),Pt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment);let ht=D.getParameter(D.UNPACK_ROW_LENGTH),Pn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),li=D.getParameter(D.UNPACK_SKIP_PIXELS),qt=D.getParameter(D.UNPACK_SKIP_ROWS),We=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),D.pixelStorei(D.UNPACK_SKIP_IMAGES,He);let bt=R.isDataArrayTexture||R.isData3DTexture,Tn=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){let mn=we.get(R),Jt=we.get(j),cn=we.get(mn.__renderTarget),q=we.get(Jt.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let De=0;De<Ae;De++)bt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(R).__webglTexture,$,He+De),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(j).__webglTexture,_e,Rt+De)),D.blitFramebuffer(ke,Ye,Ce,Ne,lt,gt,Ce,Ne,D.DEPTH_BUFFER_BIT,D.NEAREST);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||we.has(R)){let mn=we.get(R),Jt=we.get(j);fe.bindFramebuffer(D.READ_FRAMEBUFFER,ur),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,dr);for(let cn=0;cn<Ae;cn++)bt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mn.__webglTexture,$,He+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mn.__webglTexture,$),Tn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,_e,Rt+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,_e),$!==0?D.blitFramebuffer(ke,Ye,Ce,Ne,lt,gt,Ce,Ne,D.COLOR_BUFFER_BIT,D.NEAREST):Tn?D.copyTexSubImage3D(Pt,_e,lt,gt,Rt+cn,ke,Ye,Ce,Ne):D.copyTexSubImage2D(Pt,_e,lt,gt,ke,Ye,Ce,Ne);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Tn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Pt,_e,lt,gt,Rt,Ce,Ne,Ae,rt,Ge,Ct.data):j.isCompressedArrayTexture?D.compressedTexSubImage3D(Pt,_e,lt,gt,Rt,Ce,Ne,Ae,rt,Ct.data):D.texSubImage3D(Pt,_e,lt,gt,Rt,Ce,Ne,Ae,rt,Ge,Ct):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_e,lt,gt,Ce,Ne,rt,Ge,Ct.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_e,lt,gt,Ct.width,Ct.height,rt,Ct.data):D.texSubImage2D(D.TEXTURE_2D,_e,lt,gt,Ce,Ne,rt,Ge,Ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,li),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,We),_e===0&&j.generateMipmaps&&D.generateMipmap(Pt),fe.unbindTexture()},this.copyTextureToTexture3D=function(R,j,ie=null,se=null,$=0){return R.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,se=arguments[1]||null,R=arguments[2],j=arguments[3],$=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,ie,se,$)},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),fe.unbindTexture()},this.resetState=function(){T=0,A=0,b=null,fe.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function wl(n,e){let t={kind:"flare",life:2.35,max:2.35,born:n.time,ports:[],id:e.id},i=Math.cos(e.h),s=Math.sin(e.h),o=Math.cos(e.pitch),r=Math.sin(e.pitch),a=Math.cos(e.roll),c=Math.sin(e.roll);for(let l=0;l<3;l++)for(let h of[-1,1]){let u=l*.086,f=h*(e.id===-1?9:5),d=h*(52+13*l),g=-21+l*16,x=a*f,p=a*d+c*g,m=a*g-c*d,M=e.v*u-3;t.ports.push({delay:u,x:e.x+i*x+s*(M*o-f*c*r),y:e.y+M*r-f*c*o,z:e.z+s*x-i*(M*o-f*c*r),vx:i*p+s*((e.v-34)*o+m*r),vy:(e.v-34)*r+m*o,vz:s*p-i*((e.v-34)*o+m*r)})}return n.effects.push(t),t}function ca(n,e,t){let i=(1-Math.exp(-1.67*e))/1.67;return t.x=n.x+i*n.vx,t.y=n.y+i*n.vy-4.905*e*e,t.z=n.z+i*n.vz,t}function la(n,e){n.target=null,n.lure=e,n.ghost={hp:1}}function qp(n,e){if(!n.lure)return null;let t=e-n.lure.born;return t>1.85?(n.lure=null,null):ca(n.lure.ports[n.slot%2||0],t,n.ghost)}var er=Ai[0],yu=er.values.indexOf(Math.max(...er.values)),q_={x:er.x+er.w*(2*(yu%(nt+1))/nt-1),z:er.z+er.d*(2*Math.floor(yu/(nt+1))/nt-1),y:er.values[yu]+10};function Yp(){return{...q_,kind:"radar",id:501,hp:72,max:72,selected:!1,lock:0,scan:0,next:10,launches:0,downAt:null}}function Kp(n,e,t,i){let s=n.zone?.site;if(!s?.hp)return!1;if(t.strike||t.priority&&n.endless?.order||t.mark||t.cycle||t.skim&&s.selected){let h=s.selected;s.selected=t.strike?!s.selected:!1,(h||s.selected)&&(n.queue=n.lock=n.tail=n.focus=0,n.target=n.mark=n.pin=null,s.lock=0)}if(!s.selected)return!1;let o=s.x-e.x,r=e.z-s.z,a=Math.hypot(o,r),c=Xe(Math.atan2(o,r)-e.h),l=Math.atan2(s.y-e.y,a)-e.pitch;return s.blocked=!$t(e,s),s.range=Math.hypot(a,s.y-e.y),s.reason=s.blocked?"\u5C71\u4F53\u906E\u6321":s.range>1550?"\u63A5\u8FD1\u81F3 1550 m":s.range<155?"\u8DDD\u79BB\u8FC7\u8FD1":Math.abs(c)>.17?c<0?"\u5411\u5DE6\u8F6C":"\u5411\u53F3\u8F6C":Math.abs(l)>.16?l>0?"\u62C9\u5347":"\u538B\u4F4E\u673A\u5934":"",s.lock=s.reason?0:Math.min(1,s.lock+i*1.8),!0}function Zp(n,e,t,i){let s=n.zone,o=s.site;if(!o?.hp)return;let r=n.ships[0];if(!(e.hp>0&&!e.shield&&s.owner<=0&&e.y>90&&e.y<750&&Math.hypot(e.x-s.x,e.z-s.z)<980&&Math.hypot(e.x-r.x,e.z-r.z)>160)||n.time<o.next){o.scan=0;return}if(o.check>n.time||(o.check=n.time+.09,o.visible=$t(o,e)&&$t({...r,y:19},e)),!o.visible){o.scan=0;return}if(o.scan=Math.min(1,o.scan+t/3),o.scan<1)return;let c={kind:"ship",team:1,id:r.id,x:r.x,y:19,z:r.z,h:Math.atan2(e.x-r.x,r.z-e.z),pitch:Math.atan2(e.y-19,Math.hypot(e.x-r.x,e.z-r.z))};i(n,c,e,27),o.launches++,o.scan=0,o.next=n.time+12}function vu(n,e){let t=n.acoustics??=[];t.length>=32&&t.shift(),t.push({...e,at:n.time})}function jp(n,e,t){n.wavesFX.length>=24&&n.wavesFX.shift(),n.wavesFX.push({x:e.x,y:e.y,z:e.z,size:t,start:n.time})}function Jp(n,e,t){n.shock=Math.max(0,n.shock-2.85*t);let i=0;for(let s of n.wavesFX){let o=(n.time-s.start)*343,r=Math.hypot(e.x-s.x,e.y-s.y,e.z-s.z);if(r<=o){let a=Math.min(1,s.size/(1+(r/285)**2));n.shock=Math.max(n.shock,a),n.shockId++,vu(n,s)}else o<1800&&(n.wavesFX[i++]=s)}n.wavesFX.length=i}var $p="ninth.endless.scores.1";function ha(n){return Math.floor(n/60).toString().padStart(2,"0")+":"+String(Math.floor(n)%60).padStart(2,"0")}function Qp(n){n.endless={order:null,issued:0,next:12,hunts:0,raids:0,loggedHunts:0,loggedRaids:0,leg:1,won:0,started:0,toast:"",until:0,reserve:0,elite:0,personal:0},n.remaining=0}function em(n,e){let t=n.zone,i=n.endless;if(Math.max(t.blue,t.red)<60-1e-7)return;let s=t.blue>t.red,o=s&&(n.kills+t.captures>i.personal||t.held>(i.held||0)+3);s&&i.won++,o&&(n.score+=500),i.personal=n.kills+t.captures,i.held=t.held,i.leg++,i.started=n.time,i.toast=(s?"\u6211\u65B9\u5B88\u4F4F\u7A7A\u57DF":"\u654C\u519B\u593A\u53D6\u7A7A\u57DF")+(o?"  +500":"")+"\u3000\xB7\u3000\u7B2C "+i.leg+" \u6CE2\u589E\u63F4",i.until=n.time+4,t.blue=t.red=t.owner=t.previous=t.meter=0,e.hp>0&&(e.hp=Math.min(e.hp+15,n.maxHull))}var Y_=n=>Number.isSafeInteger(n)&&n>=0;function tm(){let n=!0,e=[],t=null,i=null,s=-1,o=null,r=l=>l&&["score","kills","time","leg","deaths"].every(h=>Y_(l[h]));try{let l=JSON.parse(localStorage.getItem($p));Array.isArray(l?.list)&&(e=l.list.filter(r).slice(0,5)),r(l?.last)&&(t=l.last),r(l?.live)&&(t=l.live,e=[...e,t].sort((h,u)=>u.score-h.score).slice(0,5))}catch{n=!1}function a(){try{localStorage.setItem($p,JSON.stringify({list:e,last:t,live:i}))}catch{n=!1}}function c(l,h=!1,u=!1){if(!l.endless||l.endless.saved||l.time<=0)return;let f=Math.floor(l.score),d=Math.floor(l.time);!u&&!h&&d===s&&l.kills===o?.kills&&l.deaths===o?.deaths&&l.zone.site.hp===o?.hp||(s=d,o={kills:l.kills,deaths:l.deaths,hp:l.zone.site.hp},i={score:f,time:d,kills:l.kills,leg:l.endless.leg,deaths:l.deaths},h&&(l.endless.record=f>(e[0]?.score||0),l.endless.saved=!0,t=i,e=[...e,i].sort((g,x)=>x.score-g.score).slice(0,5),i=null,s=-1,o=null),a())}return{update:c,get local(){return n},get last(){return t},get best(){return e[0]?.score||0},get list(){return e}}}var Cn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),_u=(n,e)=>n.hp>0&&n.y<=e.ceiling&&Cn(n,e)<=e.radius;function nm(n,e){let t=n.zone={site:Yp(),x:0,z:-1440,radius:800,ceiling:600,owner:0,meter:0,blue:0,red:0,home:0,away:0,held:0,captures:0,swings:0,slots:[]};n.remaining=120,n.ships=[[-210,180],[198,-262],[0,0]].map(([i,s],o)=>({x:i,y:0,z:t.z+s,h:0,hp:1,kind:"ship",id:100+o,carrier:o===2,v:5.5}));for(let i=0;i<9;i++)t.slots.push({team:+(i>=4),lane:i<4?i:i-4,next:0});Mu(n,e)}function Mu(n,e){let t=n.zone;for(let i of n.bots)i.hp||(t.slots[i.slot].next=n.time+5.5);n.bots=n.bots.filter(i=>i.hp);for(let i=0;i<9;i++){let s=t.slots[i];if(s.next>n.time)continue;let{team:o,lane:r}=s,a=o?-1:1,c=[-248,192,-120,95,0][r]*n.side,l=o?Math.PI:0,h=e(n,{...t,h:0},o?"jet":"ally",c,-a*(980+r*83),151+r*39,l);if(h.slot=i,h.lane=r,h.v=124,h.side=c<0?-1:1,h.circle=r%2?1:-1,o){let u=r===4||n.endless?.leg>=3&&r===2||n.endless?.leg>=6&&r===0?2:1;h.skill=u,h.rank=u===2?"elite":"line",h.hp=h.max=u===2?90:65}else h.hp=h.max=65;s.next=Number.MAX_SAFE_INTEGER}}function im(n,e,t){let i=n.zone,s=n.endless?5.5*Math.exp(-n.time/180):5.5;i.z-=s*t;for(let h of n.ships)h.v=s,h.z-=s*t;i.present=_u(e,i);let o=i.present&&!i.patrol,r=+o,a=0;for(let h of n.bots)_u(h,i)&&(h.team?a++:r++);i.home=r,i.away=a;let c=n.endless?.order;i.link=!!(c&&!c.hunt&&n.bots.some(h=>h.id===c.id&&_u(h,i)&&h.y<130)),i.link&&a++;let l=r-a;if(l){let h=i.owner;i.meter=Te(i.meter+Math.sign(l)*t*Math.min(2,1+.45*(Math.abs(l)-1))/5,-1,1),h*i.meter<=0&&(i.owner=0),Math.abs(i.meter)>=1-1e-8&&(i.owner=Math.sign(i.meter)),i.owner&&h!==i.owner&&(i.owner>0&&o&&i.captures++,i.previous&&i.previous!==i.owner&&i.swings++,i.previous=i.owner,n.notice=i.owner>0?"\u7A7A\u57DF\u593A\u53D6 \xB7 \u5F00\u59CB\u8BA1\u5206":"\u654C\u519B\u63A7\u5236 \xB7 \u8FDB\u5165\u7A7A\u57DF\u53CD\u593A",n.until=n.time+1.6)}if(i.owner===1&&r&&(i.blue+=t,o&&(i.held+=t,n.score+=t*12)),i.owner===-1&&a&&(i.red+=t),n.endless){em(n,e);return}(!n.remaining||n.remaining<1e-7||Math.max(i.blue,i.red)>=60-1e-7)&&(n.over=!0,i.tie=Math.abs(i.blue-i.red)<.001,n.success=!i.tie&&i.blue>i.red)}function sm(n,e,t,i,s){let o=n.zone,r=Cn(e,o),a=Math.atan2(e.x-o.x,o.z-e.z),c=n.endless?.order?.id===e.id&&!n.endless.order.hunt,h=a+e.circle*(Math.PI/2+Math.atan2(r-(c?495:305+64*e.lane),240)),u=c?85:160+42*e.lane;r>710&&(h=a+Math.PI);let f=Cn(t,e);if(!c&&e.team&&!e.lost&&t.hp&&r<970&&f<740){let d=Xe(Math.atan2(t.x-e.x,e.z-t.z)-e.h);if(Math.abs(d)<.55)return null}if(e.gun<=0&&r<1050){let d=690,g=null;for(let x of n.bots){if(x.team===e.team||!x.hp||x.assist>n.time||x.id===n.task?.enemy||x===n.mark||x===n.target)continue;let p=Cn(e,x);p>d||Math.abs(x.y-e.y)>115||Math.abs(Xe(Math.atan2(x.x-e.x,e.z-x.z)-e.h))>.34||$t(e,x)&&(g=x,d=p)}g?(e.gun=.48,s(g)):e.gun=.12}return e.v=Lt(e.v,r>710?153:117,1.7,i),{desired:Xe(h-e.h)*1.7,limit:.76,alt:u}}var K_=["\u6F6E\u58F0","\u957F\u98CE","\u8FDC\u6F6E"];function om(){return[-1710,-3890,-6240].map((n,e)=>({x:[-180,165,-170][e],y:0,z:n+108*e,v:6,h:0,team:0,id:40+e,kind:"ship",protected:!0,hp:2,name:K_[e],deck:e===2?19:9}))}function am(n,e,t){let i=e.y-2,s=Math.sqrt(2*Math.max(1,i-t.deck)/9.81),o=Math.hypot(t.x-e.x,t.z-e.z);if(e.eta=Math.max(0,(o-72*s)/(e.v-t.v)),e.eta>0)return;e.bombed=!0;let r=(t.x-e.x)/s,a=(t.z-e.z)/s-t.v;n.payloads.push({ship:t,x:e.x,y:i,z:e.z,dy:0,dx:r,dz:a,h:Math.atan2(r,-a),left:s,side:e.x<t.x?-1:1}),n.dropped++}function ua(n){let e;for(let t of n.payloads)!t.decoy&&t.left>0&&(!e||t.left<e.left)&&(e=t);return e}function da(n,e){return!n||n.left<.95?"\u6765\u4E0D\u53CA\u5E72\u6270":Math.hypot(n.ship.x-e.x,n.ship.z-e.z)>390?"\u63A5\u8FD1\u81F3 390 m":e.y>115?"\u964D\u81F3 115 m":""}function cm(n,e){let t=ua(n);return!t||da(t,e)?!1:(t.decoy=!0,t.dx+=t.side*47,t.h=Math.atan2(t.dx,-t.dz),!0)}function rm(n,e,t,i){let s=e.kind==="ship"?0:Math.hypot(e.dx,e.dz),o=e.kind==="ship"?2.3*(n.time-e.sunk):Math.abs(e.dy);n.effects.push({kind:"splash",horizontal:s,vertical:o,x:e.x,y:t,z:e.z,life:3.4,max:3.4,age:0,h:e.h,main:!0,trail:[],strength:i})}function lm(n,e,t,i){for(let s of n.ships)if(s.hp)s.z-=s.v*e;else if(s.sunk){let o=n.time-s.sunk;s.y=-Math.min(125,1.15*o*o),s.list=Math.min(1,o*.145),o>2&&!s.plume&&(s.plume=!0,rm(n,s,0,2.35))}for(let s=n.payloads.length-1;s>=0;s--){let o=n.payloads[s],r=o.ship;if(o.left-=e,o.x+=o.dx*e,o.z+=o.dz*e,o.y+=(o.dy-9.81*e*.5)*e,o.dy-=9.81*e,!(o.y>r.deck)){if(r.hp&&Math.abs(o.x-r.x)<(r.id===42?40:14)&&Math.abs(o.z-r.z)<(r.id===42?145:55))r.hp--,n.fleet=Math.round(n.ships.filter(a=>a.hp).length*100/3),r.hp||(r.sunk=n.time),n.effects.push({kind:"fire",size:1.7,seed:o.x,vx:0,vy:0,vz:0,life:3.2,max:3.2,x:o.x,y:r.deck,z:o.z,h:o.h,v:0}),i(n,r.name+(r.hp?"\u53F7\u4E2D\u5F39 \xB7 \u4EC5\u5269\u4E00\u6B21\u673A\u4F1A":"\u53F7\u5931\u5B88"));else{let a=t?t(o.x,o.z,n.time):0;if(o.y>a)continue;rm(n,o,a,1.6),o.decoy&&(n.diverted++,n.score+=250,i(n,r.name+"\u53F7 \xB7 \u8BF1\u504F\u6210\u529F  +250"))}n.payloads.splice(s,1)}}}var Su=[["\u7070\u9E25","\u64C5\u957F\u6025\u5239\u8BF1\u8D8A\u3002\u6536\u6CB9\u5B88\u4F4F\u673A\u5C3E\uFF0C\u7B49\u91D1\u5708\u4EAE\u8D77\u518D\u5F00\u706B\u3002"],["\u9006\u6D41","\u64C5\u957F\u6A2A\u5207\u548C\u53CD\u526A\u3002\u7B2C\u4E00\u6B21\u5BFC\u5F39\u4F1A\u88AB\u5E72\u6270\uFF0C\u7528\u673A\u70AE\u8DDF\u8FDB\u3002"],["\u8D64\u96BC","\u501F\u9AD8\u5EA6\u4FEF\u51B2\u56DE\u653B\u3002\u907F\u5F00\u6B63\u9762\uFF0C\u7B49\u5B83\u8F6C\u5F2F\u65F6\u5207\u8FDB\u5185\u4FA7\u3002"]],Z_=[["\u54AC\u5C3E","\u8DDF\u4F4F\u63D0\u524D\u91CF\u5708\uFF0C\u5DE6\u952E\u77ED\u70B9\u5C04"],["\u4EA4\u53C9","\u4ECE\u4FA7\u65B9\u5207\u5165\uFF0CS \u51CF\u901F\u7F29\u5C0F\u8F6C\u5F2F\u534A\u5F84"],["\u8131\u9669","\u540E\u65B9\u53D7\u5A01\u80C1\uFF0CS \u8BF1\u8D8A\u6216\u538B\u7FFC\u6025\u95EA\uFF0CC \u5E72\u6270\u5BFC\u5F39"]];function Tl(n){if(!Number.isInteger(n)||n<0||n>=9)throw Error("invalid rival");let e=Math.floor(n/3),t=n%3,[i,s]=Su[e],[o,r]=Z_[t];return{id:n,tier:e,leg:t,name:i,bio:s,title:o,hint:r}}function hm(n,e,t){let{tier:i,leg:s}=n.rival,o=i===1?-1:1,[r,a,c,l]=[[245+i*85,930+i*85,180+i*45,-.52],[715+i*62,720,205+i*50,-1.65],[-60,-390,167,.11]][s],h=t(n,e,"jet",o*r,a,c,o*l),u=[65,90,114][i];Object.assign(h,{rank:["line","elite","ace"][i],skill:i+1,hp:u,max:u,v:s===2?179:112+i*12,call:n.rival.name,reload:3.6}),n.mark=h}function wu(n){!n.endAt&&(n.deaths||n.kills||n.remaining<1e-7)&&(n.success=!!n.kills&&!n.deaths,n.endAt=n.time+.86,n.missiles=[],n.rounds=[],n.incoming=0),n.endAt&&n.time>=n.endAt&&(n.over=!0)}function um(n,e){let t=n.endless;if(!t)return;if(t.order){n.time>=t.order.until&&Tu(n,t.order.id,null);return}if(n.time<t.next||!e.hp||n.respawn)return;let i=t.issued%2===1,s,o=1/0;for(let r of n.bots){if(!r.team||!r.hp||r.lost||r.hp<r.max*.7||r.peel>n.time||r===n.target||n.missiles.some(l=>l.target===r))continue;let a=Math.hypot(r.x-n.zone.x,r.z-n.zone.z),c=Math.abs(a-(i?520:830))+(i?r.skill<2?300:0:r.lane===4?400:0);c<o&&(o=c,s=r)}if(!s){t.next=n.time+1;return}t.order={skill:s.skill,id:s.id,hunt:i,name:i?"\u730E\u96BC":"\u6F6E\u773C",until:n.time+36},i&&(s.skill=3),t.issued++}function Tu(n,e,t){let i=n.endless,s=i?.order;if(!s||s.id!==e)return;let o=n.bots.find(a=>a.id===e);o&&s.hunt&&(o.skill=s.skill);let r=t===-1;r&&(i[s.hunt?"hunts":"raids"]++,n.score+=s.hunt?750:550),i.message=s.name+(r?s.hunt?"  \u738B\u724C\u51FB\u843D  +750":"  \u6307\u6325\u4E2D\u65AD  +550":t==null?"  \u4EFB\u52A1\u7A97\u53E3\u5173\u95ED":"  \u53CB\u519B\u5DF2\u51FB\u843D"),i.messageUntil=n.time+3,i.order=null,i.next=n.time+(t==null?14:20)}function dm(){let n="ninth.vanguard.1",e=0,t=0,i=!0;try{let r=JSON.parse(localStorage.getItem(n));[r?.hunts,r?.raids].every(a=>Number.isSafeInteger(a)&&a>=0)&&(e=r.hunts,t=r.raids)}catch{i=!1}let s=()=>e>=3&&t>=3;function o(r){let a=r.endless;if(!a||a.hunts===a.loggedHunts&&a.raids===a.loggedRaids)return;let c=s();e+=a.hunts-a.loggedHunts,t+=a.raids-a.loggedRaids,a.loggedHunts=a.hunts,a.loggedRaids=a.raids,!c&&s()&&(a.message+="  \xB7  \u89E3\u9501\u300C\u65E5\u8680\u300D");try{localStorage.setItem(n,JSON.stringify({hunts:e,raids:t}))}catch{i=!1}}return{qualified:s,sync:o,get local(){return i},get raids(){return t},get hunts(){return e}}}function fm(n,e,t,i,s){if(t.priority&&n.endless?.order){let r=n.bots.find(a=>a.id===n.endless.order.id&&a.hp);r&&(n.mark=n.mark===r?null:r,n.focus=n.sideHint=n.faded=0)}else if(t.mark){let r=n.hunter?.hp?n.hunter:i.includes(n.target)&&n.target?.hp?n.target:i.find(a=>a.hp);n.mark=n.mark?null:r||null,n.focus=0,n.sideHint=0,n.faded=0}t.cycle&&i.length&&(n.pin=n.core?.hp&&n.time>=75?n.core:i.find(r=>r!==n.target&&r.revenge>n.time)||i[(i.indexOf(n.mark||n.target)+1)%i.length],n.mark&&(n.mark=n.pin,n.sideHint=0,n.faded=0),n.focus=2.5);let o=n.mark;if(o&&(!o.hp||!n.bots.includes(o)||Math.hypot(o.x-e.x,o.y-e.y,o.z-e.z)>2300)&&(n.mark=null),n.mark)if(n.focus=0,o.lost&&!n.thermal){if(n.faded=(n.faded||0)+s,n.faded<1.5)return null;n.mark=null}else{n.faded=0;let r=Xe(Math.atan2(o.x-e.x,e.z-o.z)-e.h);return(!n.sideHint||Math.abs(r)<2.96)&&(n.sideHint=r<0?-1:1),i.includes(o)&&o!==n.unseen?o:null}return n.faded=0,n.focus&&n.pin?.hp&&i.includes(n.pin)?n.pin:i.find(r=>r.hp)||null}var Au=18;function Eu(n){return n.kind==="heavy"?"heavy":n.rank==="drone"?"drone":n.skill>=2?"elite":"line"}function pm(n,e){if(!["jet","heavy","ally"].includes(e.kind))return;let t=Eu(e),i=t==="heavy"?12:t==="drone"?4.1:5,s=Math.cos(e.h),o=Math.sin(e.h),r=Math.cos(e.pitch),a=Math.sin(e.pitch),c=Math.cos(e.roll),l=Math.sin(e.roll),h=e.wing||(e.id%2?1:-1);for(;n.pieces.length>Au-3;)n.pieces.shift();let u=c*s+l*a*o,f=-l*r,d=c*o-l*a*s,g=l*s-c*a*o,x=c*r,p=l*o+c*a*s,m=e.yaw??e.roll*.57,M=e.rr||0,_=e.pr||0,y=e.part==="\u5F15\u64CE"?17:e.wing?12:14,E=o*r*e.v,T=a*e.v,A=-s*r*e.v;for(let b of[0,-1,1]){let w=i*b,S=b===h,U=b?b*y*(S?1.5:.85):-h*y*.65/6,B=b?S?-8:5:.5,H=M+(b?b*(S?5.2:2.8):h*1.36);n.pieces.push({x:e.x+u*w,y:e.y+f*w,z:e.z+d*w,dx:E+U*u+B*g+w*(-m*d+M*f),dy:T+U*f+B*x+w*(-M*u-_*d),dz:A+U*d+B*p+w*(m*u+_*f),h:e.h,pitch:e.pitch,roll:e.roll,spin:H,yaw:m+H*.16,tumble:_+H*.39,source:e.id,course:e.h,mass:b?1:6,offset:w,side:b,type:t,age:0,trail:[],next:0})}}function mm(n,e,t){let i=0;for(let s of n.pieces){if(s.age+=e,s.age>14)continue;let o=s.y>0&&n.mode===2?-4.6*(n.side||1):0,r=Math.hypot(s.dx-o,s.dy,s.dz),a=Math.sin(s.h),c=Math.cos(s.h),l=Math.cos(s.pitch),h=Math.sin(s.pitch),u=Math.cos(s.roll),f=Math.sin(s.roll),d=(s.dx-o)*(f*c-u*h*a)+s.dy*u*l+s.dz*(f*a+u*h*c),g=s.side?.0022*r+.006*Math.abs(d):88e-5*r+.0013*Math.abs(d),x=1/(1+g*e);s.dx=o+(s.dx-o)*x,s.dz*=x,s.dy=s.dy*x-9.81*e;let p=s.y;s.x+=s.dx*e,s.y+=s.dy*e,s.z+=s.dz*e;let m=Math.exp(-e*(.067+.48*g));if(s.spin*=m,s.yaw*=m,s.tumble*=m,s.roll+=s.spin*e,s.h+=s.yaw*e,s.pitch+=s.side?s.tumble*e:(Math.atan2(s.dy,Math.hypot(s.dx,s.dz))-s.pitch)*e*1.6,!s.side&&s.source===n.lastWreck&&s.age>.24&&!s.sections){let y=Math.cos(s.pitch),E=Math.sin(s.pitch);s.sections=[-1,1].map(T=>{let A=T*(s.type==="heavy"?10:5.2),b=-Math.sin(s.h)*y,w=-E,S=Math.cos(s.h)*y;return{sign:T,offset:A,age:0,x:s.x+b*A,y:s.y+w*A,z:s.z+S*A,dx:s.dx+b*T*18+T*12,dy:s.dy+T*16,dz:s.dz+S*T*18,pitch:s.pitch,roll:-s.roll,h:s.h}})}if(s.sections)for(let y of s.sections){y.age+=e;let E=1/(1+e*(y.sign>0?.98:.43));y.dx*=E,y.dy=y.dy*E-9.81*e,y.dz*=E,y.x+=y.dx*e,y.y+=y.dy*e,y.z+=y.dz*e,y.pitch+=e*2.7*y.sign,y.roll+=e*(y.sign>0?4.3:-1.7),y.h+=e*y.sign*.68,y.y<340&&y.y<Yt(y.x,y.z)&&(y.y=-100)}let M=s.y<340?Yt(s.x,s.z):0,_=M>0?M:s.y<9&&t?t(s.x,s.z,n.time):0;if(s.y<=_){let y=Math.min(e,Math.max(0,(_-s.y)/Math.max(.01,-s.dy)));p>_&&(s.x-=s.dx*y,s.z-=s.dz*y);let E=M<=0,T=E?3.4:2.15,A=(s.side?.48:1)*(s.type==="heavy"?1.38:1)*Math.min(1.22,Math.hypot(s.dx,s.dy,s.dz)/66);n.effects.push({source:s.source,course:s.course,kind:E?"splash":"dust",life:T,max:T,x:s.x,y:_,z:s.z,vertical:Math.max(0,-s.dy),horizontal:Math.hypot(s.dx,s.dz),h:Math.atan2(s.dx,-s.dz),strength:A,main:!s.side,trail:s.trail,age:s.age}),s.side||(E?n.seaHits++:n.landHits++);continue}s.age>=s.next&&(s.trail.length>=26&&s.trail.shift(),s.trail.push({x:s.x,y:s.y,z:s.z,t:s.age}),s.next+=.05),n.pieces[i++]=s}n.pieces.length=i}var pn=[{title:"\u7834\u4E91",type:"\u593A\u53D6\u7A7A\u57DF",duration:60,day:1,brief:"\u51FB\u843D\u91D1\u8272\u83F1\u5F62\u6807\u8BB0\u7684\u8FFD\u5175\uFF0C\u6551\u4E0B\u53CB\u519B\u52A0\u5165\u6218\u6597\u3002\u51FB\u843D\u5F97 1 \u70B9\uFF0C\u54AC\u5C3E\u6216\u53CD\u6740\u5404\u989D\u5916\u5F97 2 \u70B9\u3002",goals:["\u53D6\u5F97 6 \u70B9\u5236\u7A7A\u5206","\u5B8C\u6210 2 \u6B21\u54AC\u5C3E\u51FB\u843D","\u5B8C\u6210 1 \u6B21\u53CD\u6740"],reward:"\u593A\u53D6\u7A7A\u57DF\u540E\u89E3\u9501\u62A4\u822A\u3002\u593A\u5F97\u7B2C\u4E8C\u679A\u52CB\u7AE0\uFF0C\u53EF\u83B7\u5F97\u62A4\u822A\u50DA\u673A\u652F\u63F4\u3002"},{title:"\u5B88\u6F6E",type:"\u8230\u961F\u62A4\u822A",duration:60,day:0,brief:"\u62E6\u622A\u4E09\u6279\u8F70\u70B8\u673A\u3002\u6F0F\u9632\u65F6\u98DE\u5230\u8230\u65C1 390 \u7C73\u5185\uFF0C\u964D\u5230 115 \u7C73\u4EE5\u4E0B\u6309 C \u8BF1\u504F\u4E00\u679A\u3002\u6309\u4F4F B \u5F52\u961F\u3002",goals:["\u4FDD\u4F4F\u81F3\u5C11 2 \u8258\u53CB\u8230","\u4FDD\u4F4F\u5168\u90E8 3 \u8258\u53CB\u8230","\u62E6\u622A\u5168\u90E8 6 \u67B6\u8F70\u70B8\u673A"],reward:"\u4FDD\u4F4F\u5168\u90E8\u53CB\u8230\uFF0C\u7EC8\u6218\u63D0\u524D 12 \u79D2\u5F00\u653E\u76F8\u4F4D\u652F\u63F4\u3002"},{title:"\u65AD\u77DB",type:"\u65D7\u8230\u7A81\u88AD",duration:90,day:1,brief:"\u7A7F\u8D8A\u9632\u7A7A\u533A\uFF0C\u963B\u6B62\u8F70\u70B8\u673A\u7834\u574F\u62A4\u822A\u7F16\u961F\u3002\u6700\u540E 15 \u79D2\u6D6E\u7A7A\u6307\u6325\u8230\u89E3\u9664\u62A4\u76FE\uFF0C\u96C6\u4E2D\u706B\u529B\u6467\u6BC1\u5B83\u3002",goals:["\u6467\u6BC1\u6D6E\u7A7A\u6307\u6325\u8230","\u62E6\u622A\u5168\u90E8 3 \u67B6\u8F70\u70B8\u673A","\u96F6\u9635\u4EA1\u5B8C\u6210\u7A81\u88AD"],reward:"\u5B8C\u6210\u7A81\u88AD\u8D62\u5F97\u6D77\u5CE1\u6218\u5F79\u3002\u91CD\u98DE\u4EFB\u610F\u4EFB\u52A1\u53EF\u8865\u9F50\u52CB\u7AE0\uFF0C\u89E3\u9501\u673A\u7FFC\u6D82\u88C5\u3002"}],xm=n=>n.kills+2*(n.tails+n.counters),bu=n=>n.ships.filter(e=>e.protected&&e.hp>0).length;function fa(n){return n.op===0?"\u5236\u7A7A\u5206  "+xm(n)+" / 6":n.op===1?"\u53CB\u8230  "+bu(n)+" / 3\u3000\u62E6\u622A  "+n.support+" / 6":n.success?"\u6307\u6325\u8230\u5DF2\u6467\u6BC1":n.core?"\u6307\u6325\u8230  "+Math.ceil(n.core.hp*100/n.core.max)+"%":"\u62A4\u822A\u7F16\u961F  "+n.fleet+"%"}function pa(n){let e;return n.op===0?e=[xm(n)>=6,n.tails>=2,n.counters>0]:n.op===1?e=[bu(n)>=2,bu(n)===3,n.support===6]:e=[!!n.success,n.support===3,!n.deaths],e[0]?1+2*Number(e[1])+4*Number(e[2]):0}var tr=n=>(n&1)+(n>>1&1)+(n>>2&1),gm="ninth.strait.campaign.1";function ym(n=()=>!1,e=()=>!1){let t=[0,0,0],i=[0,0,0],s=!0,o=0,r=()=>t.reduce((l,h)=>l+tr(h),0);try{let l=JSON.parse(localStorage.getItem(gm));for(let h=0;h<3&&!(h&&!t[h-1]);h++)[1,3,5,7].includes(l?.masks?.[h])&&(t[h]=l.masks[h]),Number.isSafeInteger(l?.best?.[h])&&l.best[h]>0&&(i[h]=l.best[h]);l?.paint===5&&e()&&(o=5),l?.paint===4&&n()&&(o=4),[1,2,3].includes(l?.paint)&&r()>=[0,2,5,9][l.paint]&&(o=l.paint)}catch{s=!1}function a(){try{localStorage.setItem(gm,JSON.stringify({masks:t,best:i,paint:o}))}catch{s=!1}}let c=l=>l===0||l===1&&!!t[0]||l===2&&!!t[1];return{masks:t,best:i,medals:r,available:c,unlocked:n,eclipse:e,get local(){return s},get paint(){return o},select(l){(l===5?e():l===4?n():r()>=[0,2,5,9][l])&&(o=l,a())},finish(l){if(!l.over||l.settled||!c(l.op))return;l.settled=!0;let h=l.op,u=r();t[h]|=pa(l),i[h]=Math.max(i[h],Math.round(l.score)),l.added=r()-u,a()}}}var vm=[-8.9,8.9,-6.1,6.1],eo=n=>n.id===-1?n.pitch+.026+Math.max(-.042,Math.min(.16,n.alpha-.04))*.66:n.pitch,Al=n=>n.type===3?.88:n.type===4?1.06:n.type===2?.82:1,El=n=>n.type===3?1.24:n.type===4?.89:n.type===1?1.18:1;function Ru(n,e){let t=n.id===-1;return{x:t?vm[e]*Al(n):Math.sign(vm[e])*4.5,y:t?-1.08:-1,z:t?(e<2?.94:-.36)*El(n):.7}}function ma(n,e,t,i){let s=Math.cos(n.roll),o=Math.sin(n.roll),r=eo(n),a=s*e+o*t,c=s*t-o*e,l=c*Math.sin(r)+i*Math.cos(r);return{x:a*Math.cos(n.h)-l*Math.sin(n.h),y:c*Math.cos(r)-i*Math.sin(r),z:a*Math.sin(n.h)+l*Math.cos(n.h)}}function ga(n,e){let t=Ru(n,e),i=ma(n,t.x,t.y,t.z);return{x:n.x+i.x,y:n.y+i.y,z:n.z+i.z}}function _m(n,e){Object.assign(n,ga(e,n.slot));let t=ma(e,0,-1,0),i=e.v*Math.cos(e.pitch);n.inherit={x:i*Math.sin(e.h)+t.x*14+(e.slip||0)*Math.cos(e.h),y:e.v*Math.sin(e.pitch)+t.y*14+(e.up||0),z:-i*Math.cos(e.h)+t.z*14+(e.slip||0)*Math.sin(e.h)},n.h=e.h,n.pitch=eo(e),n.roll=e.roll,n.age=0,n.v=e.v,n.pending=!1}function Mm(n,e,t){if(n.age+=e,n.age<.18){let i=n.inherit;return n.x+=i.x*e,n.y+=i.y*e,n.z+=i.z*e,i.y-=9.81*e,Cu(n,t),!0}if(!n.lit){let{x:i,y:s,z:o}=n.inherit;n.h=Math.atan2(i,-o),n.pitch=Math.atan2(s,Math.hypot(i,o)),n.v=Math.hypot(i,s,o),n.lit=!0}return n.burn=1-Math.min(1,Math.max(0,(n.age-1.36)/.4)),n.v=Math.min(n.speed,n.v+e*(n.burn*987-17-9.81*Math.sin(n.pitch))),n.burn||(n.pitch-=9.81*e*Math.cos(n.pitch)/Math.max(1,n.v)),n.roll*=Math.exp(-e*6),!1}function Sm(n){let e=2.05*Math.cos(n.pitch),t=n.x-e*Math.sin(n.h),i=n.y-2.05*Math.sin(n.pitch),s=n.z+e*Math.cos(n.h),o=n.path[0];(!o||Math.hypot(t-o.x,i-o.y,s-o.z)>2.7)&&(n.path.unshift({x:t,y:i,z:s}),n.path.length>21&&n.path.pop())}function Cu(n,e){if(!e?.hp||n.age>.75)return;let t=n.x-e.x,i=n.y-e.y,s=n.z-e.z;if(t*t+i*i+s*s>23*23)return;let o=ma(e,0,-1,0),r=ma(e,0,0,-1),a=t*r.x+i*r.y+s*r.z;if(Math.abs(a)>10.8)return;let c=Math.cos(n.pitch)*(o.x*Math.sin(n.h)-o.z*Math.cos(n.h))+o.y*Math.sin(n.pitch),l=2.15*Math.abs(c),u=1.08+Math.min(1.4,9*n.age)+l-(t*o.x+i*o.y+s*o.z);u>0&&(n.x+=o.x*u,n.y+=o.y*u,n.z+=o.z*u)}var nr={x:6.55,y:.23,z:-3.36};function bl(n,e){let t=ma(n,e*nr.x*Al(n),nr.y,nr.z*El(n));return{x:n.x+t.x,y:n.y+t.y,z:n.z+t.z}}var wm=["drone","line","drone","elite","line","line","drone","line","drone","elite","line","drone","ace","line","drone","line","elite","drone","line","drone"],Tm={drone:"\u65E0\u4EBA\u673A",line:"\u6218\u6597\u673A",elite:"\u622A\u51FB\u673A",ace:"\u738B\u724C",heavy:"\u8F70\u70B8\u673A",core:"\u6307\u6325\u8230"};function Am(n,e){let t=wm[n.serial++%wm.length],i={drone:0,line:1,elite:2,ace:3}[t],s=[32,65,90,114][i];Object.assign(e,{rank:t,skill:i,hp:s,max:s,state:"\u5DE1\u822A",until:0,nextBreak:0,pressure:0,revenge:0,hitUntil:0,evaded:0})}var Em=(n,e)=>Math.atan2(e.x-n.x,n.z-e.z);function bm(n,e,t,i,s,o){let r=e.skill,a=n.time,c=Math.abs(Xe(Em(t,e)-t.h)),l=!e.lost&&c<.21&&s>2.02&&i<850&&t.hp>0&&n.target===e;e.pressure=Te(e.pressure+o*(l?1:-2),0,2);let h=n.missiles.find(x=>x.target===e&&x.lit),u=r&&!e.lost&&t.hp&&c>2.24&&s<.32&&i<680&&!t.shield;if(u&&(e.revenge=a+7,(!n.hunter||i<n.hunter.range)&&(n.hunter=e)),e.range=i,h&&!e.react&&(e.react=a+.42-.07*r),h||(e.react=0),e.lost&&e.until<=a)return e.state="\u641C\u7D22",e.v=Lt(e.v,124,1.4,o),{desired:.13*e.side,alt:e.y+15,limit:.46};if(e.until<=a)if(r&&e.nextBreak<=a&&(e.pressure>1.52-r*.26||e.hitUntil>a||h&&e.react<=a)){if(e.side=r>=2&&l&&Math.abs(t.yaw)>.16?-Math.sign(t.yaw):-e.side,r>=2){let p=m=>Yt(e.x+200*Math.sin(e.h+m*.58),e.z-200*Math.cos(e.h+m*.58))>e.y-45;p(e.side)&&!p(-e.side)&&(e.side*=-1)}let x=i<205&&s>2.1&&t.v>e.v-8;e.state=x?"\u8BF1\u8D8A":r>1&&e.evaded%2?"\u53CD\u526A":"\u8131\u79BB",e.until=a+(x?1.45:1.05+r*.26),e.nextBreak=e.until+3.2-r*.47,e.evaded++,e.pressure=0,r>=2&&h&&e.react<=a&&!e.flared&&(e.flared=!0,la(h,wl(n,e)))}else u?e.state="\u5C3E\u8FFD":r&&(e.age>5||c>1.75||e.evaded)?e.state=c>1.7?"\u56DE\u653B":"\u7ED5\u4FA7":e.state="\u5DE1\u822A";let f=0,d=94,g=t.y+25*Math.sin(e.age*.72+e.id);if(e.state==="\u8BF1\u8D8A")d=54,f=e.side*.22,g=t.y+55;else if(e.state==="\u8131\u79BB"||e.state==="\u53CD\u526A"){let x=e.until-a;f=e.side*(.32+.13*r)*(e.state==="\u53CD\u526A"&&x<.92?-1:1),d=110+r*14,g=t.y+(e.y<100?1:e.side)*(48+r*27),Yt(e.x+185*Math.sin(e.h+f),e.z-185*Math.cos(e.h+f))>e.y-40&&(f*=-1)}else if(e.state==="\u5DE1\u822A")f=r?.13*Math.sin(e.age*1.4+e.id):.047*Math.sin(e.age+e.id),d=r?102:78;else{let x=e.state==="\u5C3E\u8FFD",p=x?.22:e.state==="\u7ED5\u4FA7"?-.36:.38,m=t.x+Math.sin(t.h)*t.v*p,M=t.z-Math.cos(t.h)*t.v*p;if(f=Xe(Math.atan2(m-e.x,e.z-M)-e.h)*1.6,d=x?Te(t.v+(i-245)*.22,100,205):148+r*9,!x&&i>335&&r===2&&e.state==="\u7ED5\u4FA7"){let _=Math.min(1.7,i/490);f=Xe(Math.atan2(t.x+Math.sin(t.h)*t.v*_-e.x,e.z-t.z+Math.cos(t.h)*t.v*_)-e.h)*1.65,d=201,g=t.y+38,e.state="\u6A2A\u5207\u62E6\u622A"}else!x&&r===3&&e.state!=="\u51B2\u8FC7\u5934"&&(i>520?(g=t.y+210,d=190,e.state="\u722C\u5347\u5360\u4F4D"):e.y>t.y+48&&(g=t.y,d=221,e.state="\u4FEF\u51B2\u7A81\u51FB"));x&&((t.v<103||Math.abs(t.yaw)>.74)&&(r>=2&&e.fooled&&i>125?(d=90,f=f*.42+e.side*.37,g=t.y+67,e.state="\u9519\u4F4D\u8DDF\u8FDB"):e.commit=a+1.15),e.commit>a&&(d=212,f*=.12),e.state!=="\u9519\u4F4D\u8DDF\u8FDB"&&(g=t.y+7))}return e.commit>a&&e.state!=="\u5C3E\u8FFD"&&(d=182,f*=.12,c<1.48&&e.revenge>a&&!e.passed&&(e.fooled=!0,e.passed=!0,e.until=a+2.4,e.state="\u51B2\u8FC7\u5934",e.commit=e.until)),e.state==="\u5C3E\u8FFD"&&(e.passed=!1),e.part==="\u5F15\u64CE"&&(d*=.73),e.wing&&(f=f*.64+e.wing*.105,g-=18),e.v=Lt(e.v,d,2.3,o),{desired:f,alt:g,limit:.42+.108*r}}var Rl=1380;function Rm(n,e,t){let i=e.v*(Math.cos(e.pitch)*((e.x-n.x)*Math.sin(e.h)-(e.z-n.z)*Math.cos(e.h))+(e.y-n.y)*Math.sin(e.pitch))/Math.max(1,t),s=t/(Math.sqrt(Rl*Rl-e.v*e.v+i*i)-i);return{x:e.x+Math.sin(e.h)*Math.cos(e.pitch)*e.v*s,y:e.y+Math.sin(e.pitch)*e.v*s+4.905*s*s,z:e.z-Math.cos(e.h)*Math.cos(e.pitch)*e.v*s}}function Cm(n,e,t,i,s,o){if(!t||t.kind!=="jet"||i>890||i<48||s>.23){n.tail=0;return}let r=Math.abs(Xe(Em(e,t)-t.h))<.97;n.tail=Te(n.tail+o*(r&&s<.123?1.05:-2.6),0,1),n.tail>=1&&(t.tailUntil=n.time+.62)}function Im(n,e,t,i){if(t.gun||(n.burst=0,n.released=!0),(!t.gun||n.hot)&&(n.heat=Math.max(0,n.heat-.84*i)),n.hot&&n.released&&n.heat<.25&&(n.hot=!1),!t.gun||n.hot||n.gun)return;n.gun=.062,n.heat=Math.min(1,n.heat+.049),n.hot=n.heat>=1,n.released=!1;let s=.0018+.041*Te((n.burst++-5)/13,0,1)**1.5,o=++n.shots*2.39996,r=e.h+s*Math.cos(o),a=e.pitch+s*Math.sin(o),c=n.shots%2?-1:1,l=bl(e,c),h=e.x+420*Math.sin(r)*Math.cos(a)-l.x,u=e.y+420*Math.sin(a)-l.y,f=e.z-420*Math.cos(r)*Math.cos(a)-l.z,d=Math.hypot(h,u,f);n.rounds.push({...l,dx:h/d,dy:u/d,dz:f/d,life:1e3,side:c,serial:n.shots}),n.muzzle={side:c,time:n.time}}function Pm(n,e,t,i){let s=Rl*e,o=0;for(let r of n.rounds){let a=r.y;if(r.x+=r.dx*s,r.y+=r.dy*s-4.905*e*e,r.z+=r.dz*s,r.life-=s,r.dy-=9.81*e/Rl,r.life<=0)continue;let c=Yt(r.x,r.z),l=c||(i&&r.y<9?i(r.x,r.z,n.time):0);if(r.y<=l){let f=Te((l-r.y)/Math.max(.001,a-r.y),0,1)*s,d=c?.42:.64;n.effects.push({...r,x:r.x-r.dx*f,y:l,z:r.z-r.dz*f,kind:c?"grit":"spout",life:d,max:d});continue}let h=n.zone?.site;if(h?.hp&&Math.hypot(r.x-h.x,r.y-h.y,r.z-h.z)<10){n.hits++,t(h,16,r);continue}let u=!1;for(let f of n.bots){if(!f.team||!f.hp)continue;let d=r.x-f.x,g=r.y-f.y,x=r.z-f.z;if(Math.abs(d)+Math.abs(g)+Math.abs(x)>180)continue;let p=Te(d*r.dx+g*r.dy+x*r.dz,0,s);d-=p*r.dx,g-=p*r.dy,x-=p*r.dz;let m=f.kind==="core"?5:f.kind==="heavy"?1.72:1,M=(f.rank==="drone"?19:15)*m;if(d*d+g*g+x*x>M*M)continue;let _=(d*Math.cos(f.h)+x*Math.sin(f.h))*Math.cos(f.roll)-g*Math.sin(f.roll),y=Math.abs(_)>5*m?Math.sign(_):0;f.kind==="jet"&&(f.wing=y,f.part=y?y<0?"\u5DE6\u7FFC":"\u53F3\u7FFC":"\u5F15\u64CE",f.hitUntil=n.time+.44),n.hits++,t(f,(y?12:16)*(f.tailUntil>n.time?1.5:1),r),u=!0;break}u||(n.rounds[o++]=r)}n.rounds.length=o}var Tt=(n,e)=>Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z),Ki=(n,e)=>Math.atan2(e.x-n.x,n.z-e.z),Lm=(n,e)=>Math.atan2(e.y-n.y,Math.hypot(e.x-n.x,e.z-n.z)),Yn=(n,e)=>Math.hypot(Xe(Ki(n,e)-n.h)*Math.cos(n.pitch),Lm(n,e)-n.pitch),sr=n=>({x:n.x,y:n.y,z:n.z});function rr(n=0){return{...Sd(),x:-65,y:145,v:122,throttle:.65,z:-120,h:0,stationIndex:0,spent:0,team:0,turn:Dt[n].turn,hp:Dt[n].hp,type:n,shield:3,id:-1}}function to(n,e,t,i){return{x:n.x+Math.cos(n.h)*e+Math.sin(n.h)*i,y:t,z:n.z+Math.sin(n.h)*e-Math.cos(n.h)*i}}function kt(n,e,t,i,s,o,r=0){let a=to(e,i,o,s);a.y=Math.max(a.y,Yt(a.x,a.z)+55);let c={heavy:122,core:665,ally:150}[t]||56,l={...a,h:e.h+r,id:n.id++,kind:t,team:+(t!=="ally"),max:c,hp:c,pitch:0,roll:0,age:0,stationIndex:0,side:i<0?-1:1,v:t==="core"?90:t==="ally"?136:87,reload:3,gun:0};return t==="jet"&&Am(n,l),n.bots.push(l),l}function Iu(n,e,t,i="jet",s=950){let o=i==="jet"&&n.time>5?(n.formation++%2?1:-1)*(n.mode?-n.side:1):0,r=o&&n.formation%3!==0;for(let a=0;a<t;a++){let c=(a-(t-1)/2)*(o?216:125)+(n.id%2?26:-26)+o*s*(r?.64:.31);if(n.mode&&i==="jet"&&o){let l=a===0?-o:o,h=n.mode===1?a===0?94:187:a===0?295:140,u=kt(n,e,i,l*(s*(n.mode===1?.37:.62)+a*58),s*(.83+.12*a),h,-l*(n.mode===1?.62:1.32));a===0&&n.mode===2&&n.formation%2===1&&Object.assign(u,{rank:"elite",skill:2,hp:90,max:90});continue}kt(n,e,i,c,s+Math.abs(c)*(r?.17:.64),Math.max(42,e.y+27*Math.sin(a*5+n.time)),r?-o*1.15:c<0?.14:-.14)}}function Cl(n=2,e=[0,0,0],t=0,i=1,s=!1,o=!1){let r={payloads:[],dropped:0,diverted:0,rival:s===!0?null:s,duel:!!s,op:n,mode:t,side:i,chargeAt:n===2&&e[1]&2?48:60,waves:0,serial:0,shots:0,hits:0,below:0,cloudEscapes:0,rounds:[],burst:0,tail:0,tails:0,counters:0,id:0,formation:0,bots:[],aiClock:0,time:0,remaining:s?90:pn[n].duration,over:!1,kills:0,deaths:0,respawn:0,next:0,pieces:[],seaHits:0,landHits:0,missiles:[],traces:[],effects:[],heat:0,hot:!1,gun:0,missile:0,flare:0,thermal:0,lock:0,target:null,incoming:0,notice:"",until:0,flash:0,hit:0,focus:0,dash:0,evade:0,score:0,combo:0,streak:0,last:-20,phase:0,hitDelay:0,quiet:0,nextWave:7,warning:21,radio:0,calls:0,breaks:0,pairs:0,skim:0,support:0,fleet:100,pulse:0,charge:0,crossAt:4,sorties:0,saved:0,lostAllies:0,alliedKills:0,aaHits:0,ships:[],salvo:0,flak:0,blast:0,shock:0,shockId:0,wavesFX:[]},a=rr();if(o)return nm(r,kt),r;if(r.rival)return r.remaining=60,hm(r,a,kt),r;t&&(r.serial=i>0?2:6,r.crossAt=t===1?6:3);for(let c of n===1&&tr(e[0])<2?[1]:[-1,1])kt(r,a,"ally",c*90,c===1?-160:84,136);return n===1?(r.ships=om(),r.nextWave=7,r.warning=15,Dm(r,a),kt(r,a,"jet",t?i*350:-280,795,t===1?110:184,t?-i*.65:.4),r):s?(r.warning=9,r.serial=1,r.nextWave=10,r.crossAt=6,kt(r,a,"jet",48,525,157,.14),kt(r,a,"jet",-320,790,188,.75),r):(kt(r,a,"jet",0,380,145),t?(kt(r,a,"jet",i*182,510,t===1?102:208,-i*.32),kt(r,a,"jet",-i*280,712,t===1?165:118,i*.79),kt(r,a,"jet",i*515,940,t===1?176:283,-i*1.25),kt(r,a,"jet",-i*420,1080,120,i*.87),r):(kt(r,a,"jet",-104,486,165,.12),kt(r,a,"jet",138,558,136,-.17),kt(r,a,"jet",-425,1020,202,1.34),kt(r,a,"jet",440,1090,184,-1.48),r))}function Dm(n,e){let t=n.ships[n.waves++];for(let i of[-1,1]){let s=kt(n,e,"heavy",0,0,119+i*20),o=n.side*(n.waves===2?-1:1);s.x=t.x+i*140+(n.mode?o*(n.mode===1?97:185):0),s.z=t.z+1100+(n.mode?i*o*74:0),n.mode===1&&(s.y=94),s.h=Ki(s,t),s.dest=t.id,s.hp=s.max=91,s.eta=14}}function _n(n,e){n.notice=e,n.until=n.time+1.32}function ai(n,e,t,i){let s=e.h||0,o=e.v||0,r=e.pitch||0,a=o*Math.cos(r),c={...sr(e),kind:t,life:i,max:i,h:s,v:o};if(t==="fire"||t==="impact"){let l=(e.wing||0)*(e.kind==="heavy"?9:4.5),h=e.roll||0;c.x+=l*Math.cos(h)*Math.cos(s),c.z+=l*Math.cos(h)*Math.sin(s),c.y-=l*Math.sin(h),c.vx=Math.sin(s)*a,c.vz=-Math.cos(s)*a,c.vy=o*Math.sin(r),c.seed=(e.id||0)*2.4+s,c.size=e.kind==="heavy"?1.55:e.kind==="core"?2:e.rank==="drone"?.74:1}t==="fire"&&jp(n,c,c.size),n.effects.push(c)}function xs(n,e,t,i,s){if(!t.hp||t.shield>0||(t.kind==="core"&&e.time<75&&(i*=.1),t.hp=Math.max(0,t.hp-i),s===-1&&(e.hit=.18),t.id===-1&&(e.flash=i>10?.42:.17),t.hp))return;if(t.kind==="radar"){t.downAt=e.time,t.scan=t.lock=0,t.selected=!1,e.score+=350,e.queue=0,ai(e,t,"fire",3.1),_n(e,"\u96F7\u8FBE\u6467\u6BC1  +350 \xB7 \u8230\u9632\u5F15\u5BFC\u4E2D\u65AD");return}Tu(e,t.id,s),pm(e,t),s===-1&&t.team&&t.kind!=="core"&&(e.lastWreck=t.id),ai(e,t,"fire",2.3),t.distress&&e.lostAllies++,t.team&&s!==-1&&e.alliedKills++;let o=t.prey!=null&&e.bots.find(r=>r.hp&&r.id===t.prey);if(o&&(o.distress=!1,o.rescued=!0,o.leave=e.time+16,s===-1&&e.saved++),s===-1){e.combo=e.time-e.last<5?e.combo+1:1,e.last=e.time,e.streak=Math.max(e.streak,e.combo);let r={heavy:450,core:3e3}[t.kind]||100,a=t.revenge>e.time&&Yn(n,t)<1.18&&n.hp>0,c=t.tailUntil>e.time,l=t.assist>e.time;l&&e.pairs++,a&&e.counters++,c&&e.tails++;let h=r+(l?240:0)+(o?300:0)+(a?450:0)+(c?200:0)+90*(t.skill||0)+50*Math.min(5,e.combo-1);if(e.mode===1&&n.hp&&n.y<122&&e.below++,e.score+=h,e.kills++,e.blast=.38,t.kind==="heavy"&&!t.bombed&&e.support++,_n(e,(l?"\u534F\u540C\u51FB\u843D \xB7 ":"")+(o?"\u6551\u63F4\u6210\u529F \xB7 \u53CB\u519B\u63A9\u62A4":a?"\u53CD\u6740\u6210\u529F":c?"\u54AC\u5C3E\u51FB\u843D":t.kind==="core"?"\u6307\u6325\u8230\u6467\u6BC1":t.kind==="heavy"?"\u8F70\u70B8\u673A\u62E6\u622A":e.combo>1?e.combo+" \u8FDE\u51FB":"\u51FB\u843D\u786E\u8BA4")+"   +"+h),t.kind==="core"){for(let u=-2;u<=2;u++)ai(e,to(t,u*27,t.y,0),"fire",3+u*.28);e.success=!0}}if(t.id===-1){e.zone&&(e.zone.site.selected=!1,e.zone.site.lock=0),e.rotation&&(e.nextJet=e.rotation.peek(e.baseJet)),e.tail=0,e.rounds.length=0;for(let r of e.bots)r.revenge=0;e.combo=0,e.last=-20,e.mark=null,e.task=null,e.focus=0,e.respawn=2.3,e.deaths++,e.queue=0,e.target=null,e.lock=0,e.cause="\u654C\u65B9\u706B\u529B"}}function no(n,e,t,i,s=0){let o=e.kind!=="ship",r={...sr(e),h:e.h,pitch:e.pitch,target:t,host:e,shooter:e.id,life:5,damage:i,team:e.team,v:360,speed:e.id===-1?690:350,roll:0,age:0,lit:!o,path:[],delay:s};o&&(r.slot=e.stationIndex++%(e.id===-1?4:2),r.pending=!0),n.missiles.push(r)}function ir(n,e,t){let i=t?sr(t):{x:e.x+Math.sin(e.h)*800*Math.cos(e.pitch),z:e.z-Math.cos(e.h)*800*Math.cos(e.pitch),y:e.y+800*Math.sin(e.pitch)};vu(n,{from:sr(e),to:i}),n.traces.push({from:sr(e),to:i,team:e.team,life:.105})}function j_(n,e,t,i){if(t.flare&&!n.flare){n.flare=5;let h=wl(n,e);n.hotCloud=h;let u=n.op===1&&cm(n,e),f=n.missiles.some(d=>d.target===e);for(let d of n.missiles)d.target===e&&la(d,h);f&&(n.score+=120),_n(n,u?"\u8BF1\u9975\u751F\u6548 \xB7 \u89C2\u5BDF\u843D\u70B9":f?"\u8BF1\u5BFC\u6210\u529F   +120":"\u5E72\u6270\u5F39\u5DF2\u91CA\u653E")}let s=n.candidates||[],o=Kp(n,e,t,i),r=o?null:fm(n,e,t,s,i);r!==n.target&&(n.lock=0,n.tail=0),n.target=r,t.command&&Ad(n,e,_n);let a=r&&r!==n.unseen?Yn(e,r):10,c=r?Tt(e,r):1/0;n.lead=r&&r!==n.unseen?Rm(e,r,c):null,Cm(n,e,r,c,a,i);let l=r?.rank==="drone"||r?.kind!=="jet";if(n.lock=a<(l?.37:.15)?Math.min(1,n.lock+i*(l?3.6:.88+n.tail*.64)):0,t.missile&&!n.pressed&&n.missile<.8&&(n.queue=.8),n.pressed=t.missile,n.queue>0&&(n.queue-=i),o&&n.queue>0&&!n.missile&&n.zone.site.lock>=1)no(n,e,n.zone.site,80),n.queue=0,n.missile=Dt[e.type].reload,n.salvo=1,n.zone.site.selected=!1,n.zone.site.lock=0,_n(n,"\u5BF9\u5730\u5F39\u79BB\u67B6 \xB7 \u6062\u590D\u7A7A\u6218");else if(!o&&n.queue>0&&!n.missile&&n.lock>=1){let h=[r,...s.filter(u=>u.hp&&u!==r&&Yn(e,u)<.36&&(u.rank==="drone"||u.kind==="heavy"))].slice(0,3);h.forEach((u,f)=>no(n,e,u,u.tailUntil>n.time?124:74,f*.105)),n.queue=0,n.missile=Dt[e.type].reload,n.salvo=h.length}if(t.thermal&&n.charge>.985&&(n.request=n.time+1),n.request>n.time&&n.charge>=1&&!n.thermal&&(n.request=0,n.thermal=3.2,n.beamKills=0,n.charge=0,n.pulse=.38,_n(n,"\u76F8\u4F4D\u89C6\u754C   /   \u591A\u91CD\u8D2F\u7A7F")),n.thermal&&n.pulse<=0){n.pulse=.49;for(let h of s.filter(u=>u.hp&&Yn(e,u)<.93&&Tt(e,u)<1950&&$t(e,u)).slice(0,5))n.beamKills>=4&&h.kind!=="core"||(n.effects.push({...sr(h),kind:"beam",life:.34,max:.34}),ai(n,h,"impact",.23),xs(e,n,h,54,-1),h.hp||n.beamKills++)}n.gunLine=!!n.lead&&c<980&&Yn(e,n.lead)*c<(r.kind==="core"?73:r.kind==="heavy"?26:16),Im(n,e,t,i)}function J_(n,e){let t=(n.sorties++%2?1:-1)*(n.mode?-n.side:1),i=-t*1.19,s=960,o=Math.max(170,e.y+55),r=kt(n,e,"ally",t*425,s,o,i),a=kt(n,e,"jet",t*720,s-118,o+14,i);Object.assign(r,{pair:a.id,distress:!0,v:142,hp:96,max:96}),Object.assign(a,{prey:r.id,rank:"elite",skill:2,hp:81,max:81,v:156,gun:.65}),n.crossAt=n.time+16}function $_(n){for(let e of n.ships){if(!e.protected||!e.hp||e.nextShot>n.time)continue;e.nextShot=n.time+.24;let t={x:e.x,y:19,z:e.z+28,team:0},i;for(let o of n.bots)o.dest===e.id&&!o.bombed&&o.hp>72&&(!i||o.hp>i.hp)&&Tt(t,o)<950&&$t(t,o)&&(i=o);if(!i)continue;let s={x:i.x+18*Math.sin(n.time*21),y:i.y+12*Math.cos(n.time*14),z:i.z-9};ir(n,t,s),Tt(s,i)<17&&(i.hp=Math.max(72,i.hp-3),n.aaHits++,ai(n,s,"impact",.14))}}function Q_(n,e,t,i){e.age+=i,e.reload-=i,e.gun-=i;let s=Tt(e,t),o=Yn(e,t),r=.54,a=0,c=t.y+24*Math.sin(e.age*.72+e.id),l=e.prey!=null&&n.bots.find(p=>p.id===e.prey&&p.hp),h=n.endless?.order,u=h?.id===e.id,f=u&&h.hunt&&t.hp&&Cn(t,n.zone)<1350&&Cn(e,n.zone)<1450,d=n.zone&&!f&&!(e.peel>n.time)&&n.task?.wing!==e.id&&!(!u&&e.team&&e.lane===4&&Cn(e,n.zone)<1160&&Cn(t,n.zone)<1320)&&!(e.team&&Cn(e,n.zone)<1050&&(e.hitUntil>n.time||e.until>n.time||n.missiles.some(p=>p.target===e)))&&sm(n,e,t,i,p=>{ir(n,e,p),xs(t,n,p,12,e.id)});if(d)({desired:a,alt:c,limit:r}=d);else if(e.peel>n.time)a=e.peelSide*.94,r=.86,c=e.y<130?e.y+68:t.y+65,e.state="\u89C4\u907F\u50DA\u673A",e.v=Te(e.v+i*24,92,195);else if(l&&e.hitUntil<=n.time&&!n.missiles.some(p=>p.target===e)&&e.until<=n.time){let p=Tt(e,l);a=Xe(Ki(e,l)-e.h)*2.6,c=l.y+4,e.v=Te(l.v+(p-200)*.25,106,183),e.state="\u622A\u51FB\u53CB\u519B",e.gun<=0&&p<600&&Yn(e,l)<.24&&$t(e,l)&&(ir(n,e,l),e.gun=.48,xs(t,n,l,8,e.id))}else if(e.distress)a=.24*Math.sin(e.age*2.3),c=Math.max(145,e.y+45*Math.cos(e.age*1.8));else if(e.team)if(e.kind==="core")e.v=Te(t.v+(810-s)*.25,46,220),c=170+32*Math.sin(e.age*.44),a=Xe(t.h-e.h)*.22;else if(e.kind==="heavy"){if(e.v=78,c=100,e.dest&&!e.bombed){let p=n.ships[e.dest-40];a=Xe(Ki(e,p)-e.h)*2,am(n,e,p)}!e.dest&&e.age>11&&!e.bombed&&(e.bombed=!0,n.fleet=Math.max(0,n.fleet-30),_n(n,"\u62A4\u822A\u7F16\u961F\u53D7\u635F  \u221230%"))}else({desired:a,alt:c,limit:r}=bm(n,e,t,s,o,i)),n.zone&&(e.lane===4||f)&&e.reload<=0&&!e.lost&&t.hp&&!t.shield&&o<.28&&s>195&&s<850&&$t(e,t)&&(no(n,e,t,29),e.reload=10),n.rival&&(s>1500&&(a=Xe(Ki(e,t)-e.h)*1.85,c=t.y+40,e.v=Math.min(310,Math.max(e.v,t.v+55))),!e.lost&&!t.shield&&o<.25&&s>210&&s<920&&e.reload<=0&&$t(e,t)&&(no(n,e,t,32+4*e.skill),e.reload=9-e.skill)),!e.lost&&e.skill&&t.hp&&!t.shield&&o<.21&&s<630&&e.gun<=0&&$t(e,t)&&(e.gun=.73-e.skill*.09,ir(n,e,t),n.hitDelay||(xs(t,n,t,n.rival?7+2*e.skill:2.4,e.id),n.hitDelay=.32));else{let p=n.task?.wing===e.id&&n.time>=n.task.ready&&!n.task.obscured&&n.bots.find(m=>m.id===n.task.enemy&&m.hp&&!m.lost);if(p)({desired:a,alt:c,limit:r}=bd(n,e,p,i,(m,M)=>{ir(n,m,M),M.hp=Math.max(1,M.hp-(m.rescued?15:9)),ai(n,M,"impact",.17)})),n.task||_n(n,"\u654C\u673A\u8131\u79BB \xB7 6 \u79D2\u5185\u534F\u540C\u51FB\u843D");else{let m=to(t,e.side*(105+12*Math.sin(e.age*.52)),t.y+12,e.rescued?-130:e.side===1?-300:95),M=(m.x-e.x)*Math.sin(t.h)-(m.z-e.z)*Math.cos(t.h),_=(m.x-e.x)*Math.cos(t.h)+(m.z-e.z)*Math.sin(t.h),y=M<-300&&Math.abs(_)>180?Ki(e,m):t.h+Math.atan2(_,Math.max(150,t.v*1.35+M*.4));a=Xe(y-e.h)*1.38,c=m.y,e.v=Te(t.v+M*.52+Math.abs(_)*.12,71,242);let E=e.rescued&&n.bots.find(A=>A.team&&A.hp&&A.kind==="jet"&&!(A.assist>n.time)&&A.id!==n.task?.enemy&&A!==n.target&&A!==n.mark&&Tt(e,A)<1250&&Yn(e,A)<1.3);E&&(a=Xe(Ki(e,E)-e.h)*2,c=E.y,r=.76);let T=n.bots.find(A=>A.team&&A.hp&&A.kind==="jet"&&A.prey==null&&Tt(e,A)<900&&Yn(e,A)<.42&&(!A.revenge||A.revenge<n.time)&&!(A.assist>n.time)&&A.id!==n.task?.enemy&&A!==n.target&&A!==n.mark);T&&e.gun<=0&&$t(e,T)&&(ir(n,e,T),e.gun=.28,xs(t,n,T,e.rescued?11:3,e.id))}}e.roll+=(Te(a,-r,r)*1.75-e.roll)*i*4,e.h=Xe(e.h+e.roll*.57*i);let g=Math.sin(e.h),x=-Math.cos(e.h);c=Math.max(45,Yt(e.x+g*140,e.z+x*140)+62,c),e.pitch+=(Te(Math.atan2(c-e.y,140),-.48,.48)-e.pitch)*i*2.8,e.x+=g*e.v*i*Math.cos(e.pitch),n.mode===2&&(e.x-=n.side*(2.88+1.68*Math.sin(.005*e.z+.37*n.time))*i),e.z+=x*e.v*i*Math.cos(e.pitch),e.y=Math.max(Yt(e.x,e.z)+25,e.y+Math.sin(e.pitch)*e.v*i)}function eM(n,e,t,i){let s=n.time;if(n.zone)Mu(n,kt),um(n,e);else if(!n.rival){if(n.op===0)n.phase=s<7?0:s<20?1:2;else if(n.op===1)n.phase=4,n.waves<3&&s>=n.waves*18&&(Dm(n,e),_n(n,"\u7B2C "+n.waves+" \u6279\u8F70\u70B8\u673A\u63A5\u8FD1"));else{if(s>=5&&n.phase===0&&(n.phase=1),s>=20&&n.phase===1&&(n.phase=2),s>=28&&n.phase===2){n.phase=3;for(let a=0;a<7;a++){let c=a%2?1:-1,l=a===2?61:22,h=a===2?190:90;for(let u=0;u<26;u++){let f=c*(u%2?-1:1)*((a===2?215:146+17*a)+Math.floor(u/2)*95),d=to(e,f,0,660+a*241),g=!0;for(let x=-h;x<=h&&g;x+=h/2)for(let p of[-l,0,l]){let m=to(e,f+p,0,660+a*241+x);if(Yt(m.x,m.z)){g=!1;break}}if(g){n.ships.push({...d,h:e.h,kind:"ship",id:40+a,team:1,pitch:.36,v:0,hp:1});break}}}}s>=45&&n.phase===3&&(n.phase=4,n.nextWave=54,Iu(n,e,3,"heavy",790)),s>=60&&n.phase===4&&(n.phase=5,Iu(n,e,4,"jet",830)),s>=71&&n.phase===5&&(n.phase=6,n.core=kt(n,e,"core",295*n.side,1360,Te(e.y,118,400))),s>=75&&n.phase===6&&(n.phase=7),s>=28&&s<45&&e.y<35&&e.hp&&(n.skim+=t,n.score+=t*40),s>=n.chargeAt?n.charge=Math.min(1,n.charge+t/12):n.charge=s/n.chargeAt,s>=n.chargeAt&&!n.charged&&(n.charge=1,n.charged=!0,_n(n,"\u76F8\u4F4D\u6B66\u5668\u5C31\u7EEA  /  T"))}if(s>=n.warning&&e.hp&&!e.shield){let a=kt(n,e,"jet",n.mode?n.side*145:-95,-545,e.y+42);a.rank="elite",a.skill=2,a.hp=a.max=90,a.v=165,no(n,a,e,27),n.warning=s+(n.duel?16:n.mode===2?10:12)}if(n.phase===3&&n.ships.length&&n.flak<=0){let a=n.ships[Math.floor(s*4)%n.ships.length];n.flak=.19,ir(n,{...a,y:25},to(e,Math.sin(s*26)*78,e.y+16,190)),e.y>50&&!e.shield&&Tt(a,e)<780&&xs(e,n,e,1.6,a.id)}s>=n.crossAt&&n.remaining>12&&n.bots.length<19&&J_(n,e),n.op===1&&$_(n),n.bots=n.bots.filter(a=>a.hp&&(!a.leave||a.leave>s)&&(!a.distress||a.age<13)&&(a.kind==="core"||!a.team||a.kind==="heavy"&&a.age<(a.dest?17:12)||(a.age<15||a.revenge>s&&a.age<22||(a===n.target||a===n.mark)&&a.age<24||a.id===n.task?.enemy||a.assist>s)&&Tt(e,a)<2350))}Ed(n,e,_n),n.hunter=null;for(let a of n.bots)if(a.hp){if(a.team&&(!a.scan||s>=a.scan)){a.scan=s+.134+a.id%4*.009,a.time=s;let c=Tt(a,e);a.lost=c>240&&(i&&i(a)>.54||e.cloud>.55||!$t(a,e))}Q_(n,a,e,t)}let o=n.bots.filter(a=>a.team&&a.hp&&Tt(e,a)<1900&&Yn(e,a)<1.4&&(!a.lost||n.thermal)&&$t(e,a)),r=a=>Yn(e,a)+Tt(e,a)*9e-5-(a===n.target?.054:0)-(a.revenge>s?.26:0)-(a.kind==="heavy"?a.dest&&!a.bombed?.29:.16:a.kind==="core"?.35:0);n.candidates=o.sort((a,c)=>r(a)-r(c)),n.unseen=n.core?.hp&&s>74&&!o.includes(n.core)?n.core:null,n.unseen&&n.candidates.push(n.unseen),n.quiet=o.some(a=>Yn(e,a)<.45)?0:n.quiet+t,!n.zone&&!n.rival&&(s>n.nextWave||n.quiet>3.25)&&n.bots.length<(n.op===1?9:n.quiet>3.25?17:13)&&n.remaining>3&&(Iu(n,e,n.quiet>3.25?2:3,"jet",n.quiet>3.25?730:1050),n.nextWave=s+7.6,n.quiet=0)}function Il(n,e,t,i,s,o){if(!n.over){if(n.time+=i,Jp(n,e,i),n.pieces.length&&mm(n,i,o),n.remaining=n.endless?0:Math.max(0,(n.zone?120:n.rival?60:n.duel?90:pn[n.op].duration)-n.time),n.endAt){for(let r of["traces","effects"])n[r]=n[r].filter(a=>(a.life-=i)>0);n.flash=Math.max(0,n.flash-i),n.blast=Math.max(0,n.blast-i),n.hit=Math.max(0,n.hit-i),wu(n);return}for(let r of["hitDelay","thermal","gun","missile","flare","flash","hit","evade","dash","focus","pulse","flak","blast"])n[r]=Math.max(0,n[r]-i);n.missile||(e.spent=0),e.shield=Math.max(0,e.shield-i),n.op===1&&lm(n,i,o,_n),n.aiClock+=i,!n.reel&&n.aiClock>=1/30-1e-8&&(eM(n,e,n.aiClock,s),n.aiClock=0),n.respawn>0?(n.respawn=Math.max(0,n.respawn-i),n.respawn||(Object.assign(e,rr(n.nextJet??e.type),n.zone?{z:n.zone.z+1130}:{...sr(e),h:e.h,y:Math.max(140,e.y)}),n.rotation&&(n.rotation.commit(),n.endless?(e.type===3&&n.endless.elite++,e.type===4&&n.endless.reserve++):n.zone.rotations.push(e.type),n.nextJet=null),n.burst=0,n.pressed=!1,n.evade=n.dash=n.hitDelay=0,n.missiles=[],n.heat=n.gun=n.missile=n.flare=0,n.hot=!1,_n(n,"\u91CD\u65B0\u51FA\u51FB \xB7 "+Dt[e.type].name))):j_(n,e,t,i),Pm(n,i,(r,a,c)=>{ai(n,r,"impact",.28);let l=n.effects[n.effects.length-1];l.kind="shrapnel",l.serial=c.serial,l.dx=c.dx,l.dz=c.dz,xs(e,n,r,a,-1)},o),n.incoming=0,n.threat=null;for(let r of n.missiles){let a=r.host;if(r.pending){if(!a.hp){r.life=0;continue}if(r.delay>0){r.delay-=i;continue}_m(r,a),a===e&&(e.spent|=1<<r.slot)}r.target===e&&n.flare>4&&n.hotCloud&&la(r,n.hotCloud),r.target===e&&n.dash>0&&(r.target=null);let c=r.inherit&&Mm(r,i,a);if(r.target===e){let u=Tt(r,e);(!n.threat||u<n.threat.gap)&&(n.threat={gap:u,yaw:Xe(Ki(e,r)-e.h),ship:r.shooter===100}),c&&n.incoming++}if(c){r.y<=0&&(r.life=0);continue}let l=qp(r,n.time),h=r.target||l;if(h&&h.hp>0){let u=r.inherit?Te((r.age-.18)/.19,.08,1):1,f=(r.shooter===-1?3.6:1.52)*u*i;r.h+=Te(Xe(Ki(r,h)-r.h),-f,f),r.pitch+=Te(Lm(r,h)-r.pitch,-f,f),h===e&&(r.obscured=n.mode===1&&e.cloud>.55&&Tt(r,e)>200?(r.obscured||0)+i:0,n.flare>4||n.dash>0?r.target=null:r.obscured>=.35?(r.target=null,n.cloudEscapes++,_n(n,"\u4E91\u5C42\u906E\u853D \xB7 \u8FFD\u8E2A\u4E2D\u65AD")):n.incoming++)}else r.target=null;r.x+=Math.sin(r.h)*Math.cos(r.pitch)*r.v*i,r.z-=Math.cos(r.h)*Math.cos(r.pitch)*r.v*i,r.y+=Math.sin(r.pitch)*r.v*i,r.inherit&&Cu(r,a),r.path&&Sm(r),r.life-=i,h?.kind==="radar"&&r.y<Yt(r.x,r.z)&&(r.target=null,ai(n,r,"spark",.4),_n(n,"\u5F39\u9053\u88AB\u5C71\u810A\u906E\u6321 \xB7 \u6362\u4E2A\u89D2\u5EA6")),l&&Tt(r,l)<19&&(r.life=0,ai(n,r,"spark",.54)),r.target&&Tt(r,h)<(h.kind==="core"?67:h.kind==="radar"?12:25)&&(xs(e,n,h,r.damage,r.shooter),ai(n,r,"spark",.52),r.life=0),r.y<Yt(r.x,r.z)&&(r.life>0&&ai(n,r,"spark",.54),r.life=0)}for(let r of["missiles","traces","effects"])n[r]=n[r].filter(a=>(r==="missiles"?a.life:a.life-=i)>0);if(n.zone){n.endless&&(n.maxHull=Dt[e.type].hp),im(n,e,i),n.over||Zp(n,e,i,no);return}if(n.rival){wu(n);return}(!n.remaining||n.remaining<1e-7)&&(n.over=!0,n.remaining=0,n.success=n.duel?n.tails>=2&&n.counters>=1:!!pa(n))}}function Um(n){let e=Cl(0),t=rr(n);Object.assign(t,{x:0,y:125,z:-95,boost:.66,throttle:.9,v:156});let i=e.bots.find(s=>s.team);return Object.assign(i,{hp:65,max:65,v:122,y:146,z:-1150,h:0,rank:"line",skill:1,pitch:0}),e.bots=[i],e.candidates=[i],e.reel={stage:"\u7F16\u961F\u63A5\u8FD1",foe:i,hit:0},{b:e,f:t}}function Nm(n,e,t){let i=n.reel,s=i.foe,o=n.missiles[0],r=t*(o?o.age<.34?.32:o.age>1.63?.61:.56:i.hit?ro(n.time-i.hit,.16,.56)*.48+.28:1),a=n.time+r;return e.boost=.22+.75*ro(a,.12,2.6),e.time=a,e.z-=e.v*r,e.roll=.26*Math.sin(a*1.4)*Math.max(0,1-a/4.5),e.pitch=.015*Math.sin(a*1.7),e.y=124+Math.sin(a)*3,s.hp&&(s.z-=s.v*r,s.x=28+172*Math.max(0,1-a/3.4)**2,s.roll=.37*Math.cos(a*1.07),s.h=-.04*Math.cos(a*1.2)),Il(n,e,{gun:a>1.12&&a<1.91,missile:a>4.55&&!n.salvo},r),!s.hp&&!i.hit&&(i.hit=a,n.bots=[],n.candidates=[]),i.stage=i.hit?"\u76EE\u6807\u51FB\u6BC1":n.missiles[0]?.lit?"\u5F39\u8F7D\u8FFD\u8E2A":n.salvo?"\u6B66\u5668\u79BB\u67B6":a<2.4?"\u4F4E\u7A7A\u63A5\u8FD1":a<3.65?"\u641C\u7D22\u76EE\u6807":"\u9501\u5B9A\u5B8C\u6210",i.hit&&a-i.hit>2.05}function ro(n,e,t){let i=Te((n-e)/(t-e),0,1);return i*i*(3-2*i)}var so=new F;function zm(n,e,t){let i=e.time,s=e.reel,o=s.foe,r=e.missiles[0],a=Te(i/3,0,1),c=a*a*(3-2*a),l=n.aspect,h=l>1.13,u=0,f=h?.255:.025;if(s.hit){let d=e.pieces.find(p=>!p.side)||o,g=i-s.hit,x=ro(g,0,1.95);n.position.set(d.x-28-37*x,d.y+7+20*x,d.z+63-77*x),so.set(d.x,d.y+2,d.z),n.fov=52+7*Math.exp(-g*8),u=-.13+x*.23+.016*Math.sin(81*g)*Math.exp(-g*7),f=h?.182:0}else if(r?.lit&&r.age>.47){let d=Math.sin(r.h),g=-Math.cos(r.h),x=ro(r.age,.47,1.85);n.position.set(r.x-d*(6+x*4)-2.18,r.y+1.25+x*.45,r.z-g*(6+x*4)),so.set(r.x+d*29,r.y+29*Math.sin(r.pitch),r.z+g*29),u=.18*(1-x)-.035,f=h?.16:0,n.fov=64-19*x}else if(i>4.13){let d=r||ga(t,0),g=r?.age||0,x=ro(i,4.13,4.55),p=ro(g,.18,.47);n.position.set(d.x-5.25+x*1.32+p,d.y-1.18+p*1.92,d.z+1.45+2.28*x+2.2*p),so.set(d.x,d.y,d.z-.4-1.7*p),n.fov=49+13*p,u=-.16+.24*p,f=h?.21:0}else n.position.set(t.x-36*(1-c)-4,t.y+14-5*c,t.z+18+27*c),so.set(t.x,t.y+2+4*c,t.z-2-7*c),n.fov=56+Te(1.45-l,0,1)*27;n.lookAt(so),n.rotateY(f),n.rotateZ(u),!s.hit&&!r?.lit&&n.rotateZ(-.085*(1-c)),n.updateProjectionMatrix()}var io=new F;function Fm(n,e,t,i,s,o){let r=i.reel,a=i.time;if(a<2.18||r.hit||a>4.13&&!(i.missiles[0]?.age>.47)||(io.copy(r.foe).project(o),Math.abs(io.x)>1||Math.abs(io.y)>1||io.z>1))return;let c=(io.x+1)*e/2,l=(1-io.y)*t/2,h=!!i.missiles[0]?.lit,u=Te((a-2.4)/1.25,0,1),f=Math.round(so.copy(r.foe).distanceTo(i.missiles[0]||s)),d=h?"#fff0bf":u===1?"#ffdd81":"#93ffd9",g=Te(22*t/Math.max(5,f),21,76)+24*(1-u);n.save(),n.globalAlpha=Te((a-2.18)*4,0,1),n.strokeStyle=d,n.lineWidth=1.7,n.shadowBlur=3,n.shadowColor="#031a28";for(let x of[-1,1])for(let p of[-1,1]){let m=c+g*x,M=l+g*.71*p;n.beginPath(),n.moveTo(m-x*12,M),n.lineTo(m,M),n.lineTo(m,M-p*12),n.stroke()}n.font="bold 12px monospace",n.textAlign="center",n.fillStyle=d,n.fillText(f+" M",c,l-g*.71-11);for(let x=0;x<12;x++)n.fillStyle=x<12*u?d:"#173941aa",n.fillRect(c-36+x*6,l+g*.71+8,4,3);if(n.fillStyle=d,n.fillText(h?"TRACK  /  01":i.salvo?"FOX  2":u===1?"LOCK":"SCAN",c,l+g*.71+28),!h&&e>830){let x=e*.68,p=t*.71;n.fillStyle="#071620a6",n.fillRect(x-139,p-18,278,48),n.fillStyle=d,n.fillText("AAM    "+(i.salvo?"03":"04")+"    /    "+(i.salvo?"\u5DF2\u53D1\u5C04":u===1?"\u53D1\u5C04\u5C31\u7EEA":"\u6B63\u5728\u9501\u5B9A"),x,p);for(let m=0;m<38;m++)m<38*u&&n.fillRect(x-112+m*6,p+10,4,6)}n.restore()}function oo(n,e,t,i){let{width:s,data:o}=n.image,r=d=>d-Math.floor(d);function a(d,g){let x=r(d)*s-.5,p=r(g)*s-.5,m=Math.floor(x),M=Math.floor(p),_=(E,T)=>o[4*((T+s)%s*s+(E+s)%s)+2]/255-.5,y=(E,T,A)=>E+(T-E)*A;return y(y(_(m,M),_(m+1,M),r(x)),y(_(m,M+1),_(m+1,M+1),r(x)),r(p))}function c(d,g){let x=2.35*(d-.57735*g),p=2.35*1.1547*g,m=Math.floor(x),M=Math.floor(p),_=r(x),y=r(p),E=+(_+y>=1);function T(U,B){let H=Math.imul(m+U,1597334677)^Math.imul(M+B,3812015801);return H=Math.imul(H^H>>>16,2246822519),H^=H>>>13,a(d+(H&65535)/65536,g+(H>>>16)/65536)}let A=U=>U*U*(3-2*Math.abs(U)),b=A(1-_-y),w=A(_-E),S=A(y-E);return(b*T(E,E)+w*T(1,0)+S*T(0,1))/Math.hypot(b,w,S)}let l=c(e*134e-6+i*.009*.019,t*134e-6-i*.019*.019),h=Math.min(1,Math.max(0,(l+.3)/.58)),u=.72+.64*h*h*(3-2*h);return c((.932*e+.362*t)*52e-5+i*.009*.24+l*.065,(-.362*e+.932*t)*79e-5-i*.019*.24-l*.047)*6.2*u}var km=[.31,.42,.54,.68,.84,1];function Om(n,e,t,i){let s=Math.max(1,n*e),o=i<.34?535e3:i<.48?83e4:i<.6?119e4:i<.8?148e4:192e4,r=Math.min(t,1.5,Math.sqrt(o/s)),a=Math.max(2,Math.round(n*r)),c=Math.max(2,Math.round(e*r)),l=Math.min(1,Math.sqrt(174e4/(a*c))*i);return[a,c,Math.max(2,Math.round(a*l)),Math.max(2,Math.round(c*l))]}function Bm(){let n=4,e=0,t=0,i=0,s=0;function o(){e=0,t=0,i=0,s=0}function r(a){let c=a.length,l=c/a.reduce((d,g)=>d+g,0),h=a.slice().sort((d,g)=>d-g),u=a.filter(d=>d>.027).length/c,f=h[Math.ceil(.95*c)-1]*1e3;return s&&s--,i?i--:(e=u>=.16||l<49&&u>=.08||h[Math.floor(c/2)]>.022?e+1:0,t=l>=57&&u<.067?t+1:0,n>0&&(e>=2||u>.52)?(n--,e=t=0,i=1,s=9):n<km.length-1&&!s&&t>=6&&(n++,e=t=0,i=1)),{fps:l,p95:f,quality:km[n]}}return{observe:r,reset(){n=4,o()},clear:o}}var Kn=[{name:"\u6807\u51C6",shift:0,cover:0,wind:0},{name:"\u4F4E\u4E91\u4F0F\u51FB",shift:-60,cover:.035,wind:0,day:0},{name:"\u4FA7\u98CE\u7A81\u88AD",shift:162,cover:-.04,wind:1,day:1}],Vm=[[],[["below",2,"\u4E91\u5E95\u4E0B\u51FB\u843D"],["support",4,"\u62E6\u622A\u8F70\u70B8\u673A"],["skim",8,"\u63A0\u6D77\u79D2\u6570"]],[["saved",1,"\u6551\u63F4\u53CB\u519B"],["support",5,"\u62E6\u622A\u8F70\u70B8\u673A"],["streak",5,"\u6700\u9AD8\u8FDE\u51FB"]]];function Pu(n){let[e,t,i]=Vm[n.mode][n.op],s=Math.floor(n[e]);return{done:s>=t,text:i+" "+s+" / "+t}}var tM=n=>n===1?"\u53F3":"\u5DE6",Hm=(n,e,t)=>{if(!n)return"";let[,i,s]=Vm[n][e];return(n===1?e===0?"\u6309\u4F4F B \u964D\u81F3\u4E91\u5E95\u4E0B":e===2?"\u9632\u7A7A\u533A\u6309 B \u4F4E\u4E8E 35 m":"\u4F4E\u4E8E 122 m \u907F\u4E91":(t===1?"\u4E1C\u98CE\u5411\u897F":"\u897F\u98CE\u5411\u4E1C")+"\uFF0C\u6CE8\u610F\u6F02\u79FB")+" \xB7 "+tM(t)+"\u4FA7"+["\u5939\u51FB","\u4E3B\u653B","\u65D7\u8230"][e]+" \xB7 \u80DC\u5229\u4E14"+s+" \u2265 "+i};function Gm(){let n="ninth.weather.operations.1",e=Array.from({length:6},()=>({runs:0,best:0,done:!1,last:0})),t=0,i=!0;try{let c=JSON.parse(localStorage.getItem(n));[1,2].includes(c?.mode)&&(t=c.mode),e.forEach((l,h)=>{let u=c?.records?.[h];if(u){for(let f of["runs","best"])Number.isSafeInteger(u[f])&&u[f]>0&&(l[f]=u[f]);l.done=u.done===!0,(u.last===1||u.last===-1)&&(l.last=u.last)}})}catch{i=!1}let s=()=>{try{localStorage.setItem(n,JSON.stringify({mode:t,records:e}))}catch{i=!1}},o=(c,l=t)=>e[(l-1)*3+c],r=c=>t?-o(c).last||((c+t)%2?1:-1):1;function a(c){if(!c.over||!c.mode||c.evaluated)return;c.evaluated=!0;let l=o(c.op,c.mode);l.runs++,l.last=c.side,l.best=Math.max(l.best,Math.round(c.score));let h=Pu(c);c.extra=c.success&&h.done&&!l.done?60:0,l.done||=c.success&&h.done,c.report=Kn[c.mode].name+" \xB7 "+h.text+" \xB7 "+(c.extra?"\u9996\u6B21\u8FBE\u6210 +60 \u529F\u52CB":c.success?h.done?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210":"\u9700\u83B7\u80DC"),s()}return{get mode(){return t},get local(){return i},entry:o,side:r,finish:a,total:()=>e.filter(c=>c.done).length,select(c){[0,1,2].includes(c)&&(t=c,s())}}}function Wm(n,e,t,i){let s=e.current,o=()=>!n("#garage").hidden;function r(){let h=e.grade();n("#grade").textContent=h.title+"\u3000"+e.xp+" \u529F\u52CB"+(h.next?"  /  "+h.next:"\u3000\u6EE1\u7EA7")+(e.local?"":"\u3000\u4EC5\u672C\u6B21\u6709\u6548"),n("#xpFill").style.width=100*h.fraction+"%",n("#assigned").textContent=Dt[e.current].name+"\u3000 /\u3000 \u673A\u5E93 H",n("#hangar").style.display=o()&&s>=3?"none":"",n("#hangar .eyebrow").textContent=Dt[o()?s:e.current].name+"\u3000 \xB7\u3000\u673A\u7FFC\u6D82\u88C5"}function a(h){s=h;let u=Dt[h],f=e.stats[h],d=h>=3,g=!d&&!e.available(h);n("#fleetList").innerHTML=Dt.map((p,m)=>`<button data-jet="${m}" aria-pressed="${m===h}">${p.name}<small>${m>=3?"\u8C03\u62E8\u8BD5\u98DE "+(m+1):e.current===m?"\u5F53\u524D\u5EA7\u673A":e.available(m)?p.role:"\u5DEE "+(p.unlock-e.xp)+" \u529F\u52CB"}</small></button>`).join(""),n("#modelName").textContent=u.name+"\u3000 /\u3000 "+u.role,n("#spec").textContent=u.brief;let x=[["\u673A\u4F53\u8010\u4E45",u.hp,160],["\u76EE\u6807\u822A\u901F",Math.round(u.speed*160*3.6)+" km/h",680],["\u540C\u901F\u8F6C\u5411",Math.round(100*Math.sqrt(u.turn))+"%",125],["\u5BFC\u5F39\u8865\u7ED9",u.reload.toFixed(2)+" \u79D2",5]];n("#attributes").innerHTML=x.map(([p,m,M])=>`<div>${p}<strong>${m}</strong><i><em style="width:${100*parseFloat(m)/M}%"></em></i></div>`).join(""),n("#master").textContent=d?"\u822A\u6BCD\u4E89\u593A\u3000/\u3000\u4E34\u65F6\u8C03\u62E8":(e.mastered(h)?"\u4E13\u7CBE\u91D1\u7FFC\u5DF2\u83B7\u5F97":"\u4E13\u7CBE\u91D1\u7FFC")+"\u3000 /\u3000 "+f.runs+" \u67B6\u6B21\u3000"+f.wins+" \u80DC",n("#objectives").textContent=d?"\u6BCF 10 \u6B21\u590D\u98DE\u4E2D\u6709 8 \u6B21\u5EA7\u673A\u30011 \u6B21\u661F\u96BC\u30011 \u6B21\u71D5\u9E25\u3002\u71D5\u9E25\u4E4B\u95F4\u81F3\u5C11\u95F4\u9694 4 \u6B21\u590D\u98DE\u3002":"\u5404\u5173\u83B7\u80DC "+[1,2,4].map(p=>f.mask&p?"\u25C6":"\u25C7").join(" ")+"\u3000\uFF0B\u3000"+u.job+" "+f.progress+" / "+u.goal,n("#assign").disabled=g,n("#assign").textContent=d?"\u8BD5\u98DE 90 \u79D2 \u21B5":g?u.unlock+" \u529F\u52CB\u89E3\u9501":e.current===h?"\u8FD4\u56DE\u6218\u5F79 \u21B5":"\u8BBE\u4E3A\u5EA7\u673A \u21B5",r(),t(h)}function c(h){n("#garage").hidden=!h,n("#mission").hidden=h,n("#intel").hidden=h,n("#assigned").hidden=h,n("#chapter").textContent=h?"\u4E2D\u961F\u673A\u5E93":"\u98CE\u4E91\u6D77\u5CE1",h?a(e.current):(t(e.current),r())}function l(){if(s>=3){c(!1),i(s);return}e.select(s)&&c(!1)}return n("#assigned").onclick=()=>c(!0),n("#fleetList").onclick=h=>{let u=h.target.closest("[data-jet]");u&&a(+u.dataset.jet)},n("#assign").onclick=l,n("#cancel").onclick=()=>c(!1),r(),{refresh:r,key(h){return h.code==="KeyH"?(h.repeat||c(!o()),!0):o()?(h.preventDefault(),h.repeat||(h.code==="Escape"&&c(!1),(h.code==="Enter"||h.code==="Space")&&l(),/^Digit[12345]$/.test(h.code)&&a(+h.code.at(-1)-1),(h.code==="ArrowRight"||h.code==="ArrowLeft")&&a((s+(h.code==="ArrowLeft"?4:1))%5)),!0):!1}}}function Xm(n,e,t,i,s){let o=n("#briefing"),r=["\u539F\u88C5\u949B\u7070","\u7425\u73C0\u4E2D\u961F","\u5317\u6D77\u51B0\u84DD","\u8D64\u96BC"],a=[0,2,5,9],c=0;function l(){let f=pn[c],d=e.masks[c],g=t.mode,x=t.entry(c),p=g?x.best:e.best[c];n("#conditions").innerHTML=Kn.map((m,M)=>`<button data-plan="${M}" aria-pressed="${g===M}">${m.name}${M&&t.entry(c,M).done?" \u25C6":""}</button>`).join(""),n("#contract").hidden=!g,n("#contract").textContent=g?Hm(g,c,t.side(c))+(x.done?" \xB7 \u5DF2\u8FBE\u6210":" \xB7 \u9996\u6B21 +60 \u529F\u52CB"):"",n("#reward").hidden=!!g,n("#opList").innerHTML=pn.map((m,M)=>`<button data-op="${M}" aria-pressed="${c===M}"><small>0${M+1}</small>${m.title}<i>${e.available(M)?"\u25C6".repeat(tr(e.masks[M]))+"\u25C7".repeat(3-tr(e.masks[M])):"\u5F85\u89E3\u9501"}</i></button>`).join(""),n("#opName").textContent=f.type,n("#sector").textContent="\u4EFB\u52A1 0"+(c+1)+"\u3000 /\u3000 "+f.duration+" \u79D2\u3000 /\u3000 "+(Kn[g].day??f.day?"\u9EC4\u660F":"\u767D\u663C"),n("#story").textContent=f.brief,n("#tasks").innerHTML=f.goals.map((m,M)=>`<div><i>${d&1<<M?"\u25C6":"\u25C7"}</i>${m}<small>${M?"\u6311\u6218":"\u4E3B\u76EE\u6807"}</small></div>`).join(""),n("#reward").textContent=f.reward,n("#total").textContent=e.medals()+" / 9 \u52CB\u7AE0\u3000 "+t.total()+" / 6 \u6218\u672F\u6311\u6218\u3000 "+(e.local&&t.local?"\u672C\u673A\u8FDB\u5EA6":"\u4EC5\u672C\u6B21\u6709\u6548"),n("#best").textContent=p?"\u672C\u6218\u51B5\u6700\u4F73\u3000"+p:"",n("#depart").disabled=!e.available(c),n("#depart").textContent=e.available(c)?"\u8D77\u98DE\u3000 \u21B5":"\u5148\u5B8C\u6210\u300C"+pn[c-1].title+"\u300D",n("#support").textContent=c===1&&tr(e.masks[0])>=2?"\u63F4\u519B\u5DF2\u5C31\u4F4D\u3000 /\u3000 \u53CC\u50DA\u673A":c===2&&e.masks[1]&2?"\u8230\u961F\u652F\u63F4\u3000 /\u3000 \u76F8\u4F4D\u63D0\u524D 12 \u79D2":"",n("#livery").innerHTML=r.map((m,M)=>`<button data-paint="${M}" aria-pressed="${e.paint===M}" ${e.medals()<a[M]?"disabled":""}>${m}${e.medals()<a[M]?" \xB7 "+a[M]+"\u25C6":""}</button>`).join("")+(e.unlocked()?`<button data-paint="4" aria-pressed="${e.paint===4}">\u7834\u7F51\u5148\u950B</button>`:"")+(e.eclipse()?`<button data-paint="5" aria-pressed="${e.paint===5}">\u65E5\u8680</button>`:"")}function h(f){c=f,l(),s(c)}function u(){e.available(c)&&(o.hidden=!0,i(c))}return n("#conditions").onclick=f=>{let d=f.target.closest("[data-plan]");d&&(t.select(+d.dataset.plan),h(c))},n("#opList").onclick=f=>{let d=f.target.closest("[data-op]");d&&h(+d.dataset.op)},n("#livery").onclick=f=>{f.target.dataset.paint&&(e.select(+f.target.dataset.paint),l(),s(c))},n("#zoneLaunch").onclick=()=>{o.hidden=!0,i(0,!1,!1,!0)},n("#drill").onclick=()=>{o.hidden=!0,i(1,!1,!0)},n("#depart").onclick=u,n("#duel").onclick=()=>{o.hidden=!0,i(0,!0)},{show(f){o.hidden=!1,h(f)},key(f){if(!f.repeat){if(f.code==="Digit7"){n("#zoneLaunch").click();return}if(f.code==="Digit6"){n("#drill").click();return}if(f.code==="Digit4"){n("#duel").click();return}f.code==="KeyV"&&(t.select((t.mode+1)%3),h(c)),(f.code==="Enter"||f.code==="Space")&&(f.preventDefault(),u()),/^Digit[123]$/.test(f.code)&&h(+f.code.at(-1)-1),(f.code==="ArrowRight"||f.code==="ArrowLeft")&&h((c+(f.code==="ArrowLeft"?2:1))%3)}}}}function qm(n){let e=n.calls?"<br>\u547C\u53EB "+n.calls+"\u3000\u903C\u9000 "+n.breaks+"\u3000\u534F\u540C\u51FB\u843D "+n.pairs:"";if(n.zone){let o=n.zone,r=o.rotations?.length?"<br>\u590D\u98DE "+o.rotations.length+" \u6B21\u3000\u661F\u96BC "+o.rotations.filter(a=>a===3).length+"\u3000\u71D5\u9E25 "+o.rotations.filter(a=>a===4).length:"";return"<strong>"+(o.tie?"\u53CC\u65B9\u6218\u5E73":n.success?"\u593A\u5F97\u7A7A\u57DF":"\u7A7A\u57DF\u5931\u5B88")+"\u3000"+o.blue.toFixed(2)+"\u3000\u5BF9\u3000"+o.red.toFixed(2)+"</strong><br>\u53C2\u4E0E\u593A\u53D6 "+o.captures+" \u6B21\u3000\u9A7B\u5B88 "+Math.floor(o.held)+" \u79D2\u3000\u9635\u5730\u6613\u624B "+o.swings+" \u6B21<br>\u51FB\u843D "+n.kills+"\u3000\u9635\u4EA1 "+n.deaths+"\u3000\u53CB\u519B\u51FB\u843D "+n.alliedKills+"<br>"+(o.site.hp?"\u654C\u96F7\u8FBE\u8FD0\u4F5C":"\u96F7\u8FBE\u6467\u6BC1 +20 \u529F\u52CB")+"\u3000\u8230\u9632\u53D1\u5C04 "+o.site.launches+" \u6B21"+r+e+"<br>"+n.promotion+"<br>Enter \u8FD4\u56DE\u3000\xB7\u3000N \u518D\u6218"}if(n.drill)return"<strong>"+(n.success?"\u62A4\u822A\u6210\u529F":"\u8230\u961F\u5931\u5B88")+"\u3000/\u3000"+fa(n)+"</strong><br>\u654C\u673A\u6295\u5F39 "+n.dropped+" \u679A\u3000\u8BF1\u504F "+n.diverted+" \u679A"+e+"<br>\u6F14\u7EC3\u4E0D\u8BA1\u5165\u6218\u5F79\u3000\xB7\u3000N \u91CD\u8BD5\u3000\xB7\u3000Enter \u8FD4\u56DE";if(n.rival)return"<strong>"+n.rival.name+"\u3000/\u3000"+(n.success?"\u51FB\u843D\u786E\u8BA4":n.deaths?"\u6218\u673A\u635F\u6BC1":"\u5BF9\u624B\u8131\u79BB")+"</strong><br>"+(n.success?"\u7528\u65F6 "+(n.endAt-.86).toFixed(2)+" \u79D2\u3000"+n.promotion:n.rival.hint)+"<br>N \u518D\u6218\u3000\xB7\u3000Enter \u8FD4\u56DE\u738B\u724C\u699C";if(n.duel)return"<strong>"+(n.success?"\u8FFD\u51FB\u4E0E\u53CD\u6740\u5B8C\u6210":"\u8FFD\u51FB\u4E0E\u53CD\u6740 \xB7 \u590D\u76D8")+"</strong>"+e+"<br>\u54AC\u5C3E\u51FB\u843D "+n.tails+" / 2\u3000\u53CD\u6740 "+n.counters+" / 1\u3000\u603B\u51FB\u843D "+n.kills+"\u3000\u9635\u4EA1 "+n.deaths+"<br>"+(n.tails<2?"\u76EF\u4F4F\u673A\u5C3E\u7EA6\u4E00\u79D2\uFF0C\u7B49\u9752\u5708\u8F6C\u91D1\u518D\u70B9\u5C04":n.counters?"\u6311\u6218\u96F6\u9635\u4EA1\u5B8C\u6210\u8FFD\u51FB":"\u8FFD\u5175\u63A5\u8FD1\u65F6\u6309 Z \u51CF\u901F\uFF0C\u7B49\u5B83\u51B2\u5230\u524D\u65B9\u518D\u5F00\u706B")+"<br>\u7EC3\u4E60\u4E0D\u8BA1\u5165\u6218\u5F79\u3000\xB7\u3000N \u91CD\u98DE\u3000\xB7\u3000Enter \u8FD4\u56DE";let t=pa(n),i=pn[n.op];return"<strong>"+(n.success?["\u7A7A\u57DF\u593A\u56DE","\u62A4\u822A\u6210\u529F","\u6D77\u5CE1\u7A81\u7834"][n.op]:["\u672A\u80FD\u593A\u7A7A","\u8230\u961F\u5931\u5B88","\u6307\u6325\u8230\u8131\u79BB"][n.op])+"\u3000 /\u3000 "+fa(n)+"</strong>"+(n.report?"<br>"+n.report:"")+"<br>"+i.goals.map((o,r)=>(t&1<<r?"\u25C6 ":"\u25C7 ")+o).join("\u3000")+"<br>\u51FB\u843D "+n.kills+"\u3000\u54AC\u5C3E "+n.tails+"\u3000\u53CD\u6740 "+n.counters+"\u3000\u9635\u4EA1 "+n.deaths+"\u3000\u673A\u70AE\u547D\u4E2D\u7387 "+Math.round(100*n.hits/Math.max(1,n.shots))+"%"+e+(n.op===1?"<br>\u8230\u961F\u8BF1\u504F "+n.diverted+" \u679A\u3000\xB7\u3000\u654C\u673A\u6295\u5F39 "+n.dropped+" \u679A":"")+"<br>\u6551\u63F4 "+n.saved+"\u3000\u53CB\u519B\u51FB\u843D "+n.alliedKills+"\u3000\u53CB\u519B\u635F\u5931 "+n.lostAllies+"<br><b>"+n.promotion+"</b><br>\u6218\u7EE9 "+Math.round(n.score)+"\u3000\u65B0\u589E\u52CB\u7AE0 "+n.added+"\u3000\xB7\u3000Enter \u8FD4\u56DE\u6218\u5F79\u3000\xB7\u3000N \u91CD\u98DE"}function Ym(n,e,t){let i=0,s=()=>!n("#ladder").hidden;function o(a){i=Math.min(8,Math.max(0,a));let c=Tl(i),l=e.wins,h=!i||!!l[i-1];n("#roster").innerHTML=Su.map(([u],f)=>"<div><strong>"+u+"</strong>"+[0,1,2].map(d=>{let g=f*3+d;return'<button data-flight="'+g+'" aria-pressed="'+(g===i)+'">'+Tl(g).title+"<small>"+(l[g]?(l[g]/1e3).toFixed(2)+" s":g&&!l[g-1]?"\u5F85\u89E3\u9501":"\u53EF\u6311\u6218")+"</small></button>"}).join("")+"</div>").join(""),n("#season").textContent=(l.every(Boolean)?"\u6D77\u5CE1\u738B\u724C\u8FBE\u6210":"\u5355\u673A\u5BF9\u51B3")+"\u3000\xB7\u3000"+l.filter(Boolean).length+" / 9\u3000\xB7\u3000"+(e.local?"\u672C\u673A\u8FDB\u5EA6":"\u4EC5\u672C\u6B21\u6709\u6548"),n("#duelist").textContent="0"+(i+1)+"\u3000"+c.name+"\u3000/\u3000"+c.title,n("#read").textContent=c.bio,n("#tip").textContent=c.hint,n("#fight").disabled=!h,n("#fight").textContent=h?l[i]?"\u5237\u65B0\u7EAA\u5F55 \u21B5":"\u8FCE\u6218 \u21B5":"\u5148\u8D62\u4E0B\u4E0A\u4E00\u573A"}function r(a,c){n("#ladder").hidden=!a,n("#mission").hidden=a,n("#assigned").hidden=a,n("#intel").hidden=a,n("#chapter").textContent=a?"\u6D77\u5CE1\u738B\u724C":"\u98CE\u4E91\u6D77\u5CE1",a&&o(c??Math.min(8,e.wins.filter(Boolean).length))}return n("#rivals").onclick=()=>r(!0),n("#leave").onclick=()=>r(!1),n("#roster").onclick=a=>{let c=a.target.closest("button");c&&o(+c.dataset.flight)},n("#fight").onclick=()=>{i&&!e.wins[i-1]||(r(!1),n("#briefing").hidden=!0,t(0,Tl(i)))},{show:()=>r(!0),key(a){if(!s())return a.code!=="Digit5"||!n("#garage").hidden?!1:(r(!0),!0);if(a.code==="Tab")return!0;if(a.preventDefault(),!a.repeat){a.code==="Escape"&&r(!1),(a.code==="Enter"||a.code==="Space")&&n("#fight").click();let c={ArrowLeft:-1,ArrowRight:1,ArrowDown:3,ArrowUp:-3}[a.code];c&&o(i+c)}return!0}}}var Km="ninth.strait.log.1";function Zm(){let n={pairs:0,runs:0,tails:0,counters:0,clean:0,accuracy:0,high:0,wins:0};try{let o=JSON.parse(localStorage.getItem(Km));for(let r in n)Number.isSafeInteger(o?.[r])&&o[r]>=0&&(n[r]=o[r])}catch{}let e=[["\u53CC\u7FFC\u534F\u540C","\u50DA\u673A\u538B\u5236\u540E\u51FB\u843D","pairs",[1,4,12,24]],["\u54AC\u5C3E\u730E\u624B","\u54AC\u5C3E\u51FB\u843D","tails",[1,5,20,50]],["\u7EDD\u5730\u53CD\u51FB","\u53CD\u6740","counters",[1,3,10,30]],["\u7CBE\u786E\u70B9\u5C04","\u673A\u70AE\u547D\u4E2D\u7387\uFF08\u6BCF\u5C40\u81F3\u5C11 30 \u53D1\uFF09","accuracy",[25,40,55,70]],["\u6D77\u5CE1\u5B88\u536B","\u51FB\u6BC1\u6307\u6325\u8230","wins",[1,3,10,25]],["\u5168\u8EAB\u800C\u9000","\u96F6\u9635\u4EA1\u83B7\u80DC","clean",[1,3,5,10]]],t=!0;function i(o){if(!(!o.over||o.recorded)){o.recorded=!0,n.runs++,n.pairs+=o.pairs||0,n.tails+=o.tails,n.counters+=o.counters,n.high=Math.max(n.high,Math.round(o.score)),o.shots>=30&&(n.accuracy=Math.max(n.accuracy,Math.round(100*o.hits/o.shots))),o.success&&o.op===2&&(n.wins++,o.deaths||n.clean++);try{localStorage.setItem(Km,JSON.stringify(n))}catch{t=!1}}}function s(){return"<strong>\u98DE\u884C\u65E5\u5FD7\u3000 /\u3000 "+n.runs+" \u67B6\u6B21</strong><br>\u6700\u4F73\u6218\u7EE9 "+n.high+"\u3000\xB7\u3000"+(t?"\u672C\u673A\u8BB0\u5F55":"\u4EC5\u672C\u6B21\u6709\u6548")+e.map(([o,r,a,c])=>{let l=c.filter(h=>h<=n[a]).length;return'<div class="badge"><b>'+o+"</b>\u3000"+("\u25C6".repeat(l)+"\u25C7".repeat(4-l))+"<br>"+r+"\u3000"+n[a]+(l===4?"\u3000\u5DF2\u5B8C\u6210":" / "+c[l])+(a==="accuracy"?"%":"")+"</div>"}).join("")}return{finish:i,summary:s,stats:n}}var ya=(n,e,t)=>Math.max(e,Math.min(n,t));function or(n,e,t){let i=n.x-e.x,s=n.y-e.y,o=n.z-e.z,r=Math.hypot(i,s,o),a=Math.max(1,r),c=t?i*t[0]+s*t[1]+o*t[2]:i*Math.cos(e.h)+o*Math.sin(e.h),l=t?i*t[8]+s*t[9]+o*t[10]:o*Math.cos(e.h)-i*Math.sin(e.h);return{d:r,pan:ya(1.28*c/a,-.98,.98),hz:(1200+13500/(1+(r/410)**2))*(1-.53*Math.max(0,l/a))}}function nM(n,e){let t=n.from,i=n.to.x-t.x,s=n.to.y-t.y,o=n.to.z-t.z,r=ya(((e.x-t.x)*i+(e.y-t.y)*s+(e.z-t.z)*o)/(i*i+s*s+o*o||1),0,1);return{x:t.x+r*i,y:t.y+r*s,z:t.z+r*o,u:r}}var xa=(n,e)=>1/Math.sqrt(1+(n/e)**2);function jm(n,e,t){let i=n.createGain(),s=new Set,o=new Map,r={};i.connect(e);let a=-1,c=0,l=0,h=0,u=0,f,d,g=[];function x(){for(let y of s)y.fade();o.clear(),g.length=0,a=-1,c=l=h=0}function p(y,E,T,A,b=1,w=0,S=!1){if(!t[E])return;if(s.size>=14){if(y==="fire"||y==="air")return;let P=[...s].find(N=>N.key==="fire"||N.key==="debris");if(!P)return;P.fade()}let U=n.createBufferSource(),B=n.createGain(),H=n.createStereoPanner(),V=n.createBiquadFilter(),Q=n.currentTime;U.buffer=t[E],U.loop=S,U.playbackRate.value=b,V.Q.value=-.5,U.connect(V),V.connect(B),B.connect(H),H.connect(i),H.pan.value=T.pan,V.frequency.value=T.hz,B.gain.value=A,w&&(B.gain.setValueAtTime(A,Q+w*.72),B.gain.exponentialRampToValueAtTime(1e-4,Q+w));let K={key:y,s:U,p:H,g:B,filter:V,fade(){if(!s.delete(K))return;let P=n.currentTime;B.gain.cancelScheduledValues(P),B.gain.setTargetAtTime(0,P,.024),U.stop(P+.14)}};return U.onended=()=>s.delete(K),U.start(Q,S?Math.random()*4:0),w&&U.stop(Q+w),s.add(K),r[y]=(r[y]||0)+1,u=Math.max(u,s.size),K}function m(y,E,T,A){let b=n.currentTime;y.p.pan.setTargetAtTime(E.pan,b,.022),y.filter.frequency.setTargetAtTime(E.hz,b,.065),T!=null&&y.g.gain.setTargetAtTime(T,b,.055),A&&y.s.playbackRate.setTargetAtTime(A,b,.07)}function M(y){let E=[];for(let T of y.bots){if(!T.hp||T.kind==="core")continue;let A=or(T,f,d);A.d<1250&&E.push({a:T,pos:A})}E.sort((T,A)=>T.pos.d*(o.has(T.a)?.85:1)-A.pos.d*(o.has(A.a)?.85:1)),E.length=Math.min(4,E.length);for(let[T,A]of o)E.some(b=>b.a===T)||(A.fade(),A.pass?.fade(),o.delete(T));for(let{a:T,pos:A}of E){let b=o.get(T);if(!b){if(b=p("air","engine",A,0,1,0,!0),!b)continue;b.d=A.d,b.t=y.time,b.ready=0,o.set(T,b)}let w=A.d,S=(b.d-w)/Math.max(.001,y.time-b.t);b.d=w,b.t=y.time;let U=ya(S,-240,240),B=ya(.96+(T.v-120)*.001+U*.00195,.58,1.56),H=1.52*xa(w,135)*ya((1250-w)/500,0,1)*(.79+Math.abs(U)/340);m(b,A,H,B),w<225&&U>65&&b.ready<y.time&&(b.ready=y.time+4,b.pass=p("pass","pass",A,.01,1.2)),b.pass&&s.has(b.pass)&&m(b.pass,A,2.18*xa(w,115),B)}}function _(y,E,T,A){if(y.reel||y.respawn){a>=0&&x();return}f=E,d=T,i.gain.setTargetAtTime(A,n.currentTime,.05),a<0&&(a=y.time-.001),M(y);for(let b of y.acoustics||[])if(!(b.at<=a)){if(b.from){g.length<24&&g.push(b);let w=nM(b,E),S=or(w,E,T).d;if(S>46||w.u<.03||y.time<c)continue;c=y.time+.145;let U=or(S<2?b.from:w,E,T);U.hz=15500;let B=p("zip","zip",U,2.35*xa(S,24),.89+Math.random()*.26);if(B){let H=or(b.to,E,T).pan;B.filter.type="bandpass",B.filter.Q.value=1.4,B.filter.frequency.setValueAtTime(7100,n.currentTime),B.filter.frequency.exponentialRampToValueAtTime(1250,n.currentTime+.115),B.p.pan.setValueAtTime(U.pan,n.currentTime),B.p.pan.linearRampToValueAtTime(w.u<.98?H:U.pan*.45,n.currentTime+.095)}}else if(y.time>=l){let w=or(b,E,T),S=Math.min(2.3,2.12*b.size*xa(w.d,370));l=y.time+.095;let U=p("boom","boom",w,S,.86+Math.random()*.16);U&&(U.anchor=b),p("debris","launch",w,S*1.45,.67,1.25)}}for(let b=g.length-1;b>=0;b--){let w=g[b],S=or(w.from,E,T),U=(y.time-w.at)*343;U<S.d&&U<1750||(g.splice(b,1),!(S.d>1750||y.time<h)&&(h=y.time+.075,p("fire","gun",S,1.48*xa(S.d,330),.82+Math.random()*.33,.22+Math.random()*.18)))}for(let b of s)b.anchor&&m(b,or(b.anchor,E,T));a=y.time}return{update:_,stop:x,status:()=>({counts:r,peak:u,active:s.size})}}var iM={checkin:"\u8770\u86C7\u4E00\u53F7\uFF0C\u8FD9\u91CC\u662F\u5B88\u671B\uFF0C\u51C6\u8BB8\u4EA4\u6218\u3002",six:"\u516D\u70B9\u949F\u65B9\u5411\u6709\u654C\u673A\uFF01",incoming:"\u5BFC\u5F39\u6765\u88AD\uFF0C\u7ACB\u5373\u89C4\u907F\uFF01",splash:"\u51FB\u843D\u4E00\u67B6\uFF0C\u6253\u5F97\u6F02\u4EAE\u3002",kill:"\u76EE\u6807\u5DF2\u6467\u6BC1\u3002",support:"\u50DA\u673A\u6B63\u5728\u63A5\u8FD1\u3002",radar:"\u654C\u65B9\u96F7\u8FBE\u5DF2\u6467\u6BC1\u3002",capture:"\u7A7A\u57DF\u5DF2\u63A7\u5236\u3002",lost:"\u654C\u519B\u5DF2\u63A7\u5236\u7A7A\u57DF\u3002",priority:"\u5DF2\u6807\u8BB0\u4F18\u5148\u76EE\u6807\u3002",reinforce:"\u589E\u63F4\u5373\u5C06\u62B5\u8FBE\u3002",respawn:"\u8770\u86C7\u4E00\u53F7\uFF0C\u6B22\u8FCE\u5F52\u961F\u3002"};function Jm(){let n=document.querySelector("#radioVolume");try{n.value=localStorage.getItem("echoRadio")??"85"}catch{}n.nextElementSibling.textContent=n.value+"%",n.oninput=()=>{n.nextElementSibling.textContent=n.value+"%";try{localStorage.setItem("echoRadio",n.value)}catch{}}}function $m(n,e,t){let i={},s=new Set,o={},r=new WeakSet,a=new WeakSet,c=jm(n,e,i),l=document.querySelector("#comms"),h=document.querySelector("#radioVolume"),u=n.createGain(),f=n.createGain();u.connect(e),f.connect(e);let d,g,x,p,m,M,_,y,E,T,A="";function b(){f.gain.value=h.value/50,h.nextElementSibling.textContent=h.value+"%",+h.value||(g=null,S())}h.addEventListener("input",b),b();for(let[V,Q]of Object.entries(globalThis.airSounds)){let K=Uint8Array.from(atob(Q),P=>P.charCodeAt(0));n.decodeAudioData(K.buffer).then(P=>i[V]=P).catch(()=>console.warn("Audio unavailable",V))}function w(V,Q,K=0,P=0,N=!1,z=u){if(!i[V])return;let Y=n.createBufferSource(),te=n.createGain(),ue=n.currentTime;if(Y.buffer=i[V],Y.connect(te),K&&n.createStereoPanner){let L=n.createStereoPanner();L.pan.value=K,te.connect(L),L.connect(z)}else te.connect(z);N&&(Y.loop=!0,V==="gun"&&(Y.loopStart=.36,Y.loopEnd=1.48)),z===u&&(Y.playbackRate.value=.98+Math.random()*.04),te.gain.setValueAtTime(0,ue),te.gain.linearRampToValueAtTime(Q,ue+.006);let re={s:Y,g:te,stop(){if(!s.delete(re))return;let L=n.currentTime;te.gain.cancelScheduledValues(L),te.gain.setTargetAtTime(0,L,.008),Y.stop(L+.05)}};return s.add(re),Y.onended=()=>{s.delete(re),M===re&&S()},Y.start(ue,P),o[V]=(o[V]||0)+1,re}function S(){M?.stop(),M=null,l.hidden=!0,u.gain.setTargetAtTime(1,n.currentTime,.07)}function U(){c.stop();for(let V of s)V.stop();g=null,p=d=null,S()}function B(V,Q,K=6){let P=n.currentTime;if(!(!+h.value||!i[V]||E[V]>P)){if((M||P<y)&&(Q<4||_>=Q)){Q===3&&_<4&&(g={id:V,until:P+2.6});return}g=null,S(),_=Q,E[V]=P+K,y=P+i[V].duration+.78,M=w(V,1,0,0,!1,f),A=V,u.gain.setTargetAtTime(Q>=4?.4:.85,P,.028),t(4700,880,.09,.21,!0),l.classList.toggle("urgent",Q>=4),l.firstElementChild.textContent=(["checkin","six","incoming"].includes(V)?"OVERWATCH":"CONTROL")+"   /   UHF  251.0",l.lastElementChild.textContent=iM[V],l.hidden=!1}}function H(V,Q,K,P,N){if(x!==V){U(),x=V,E={},y=_=0,T=!1;return}if(c.update(V,Q,N,M?_>=4?.29:.58:1),d||(d=w("engine",0,0,0,!0,e)),d){let z=n.currentTime,Y=V.reel&&V.missiles[0]?.age>.47,te=.66*Q.throttle+.34*Q.boost,ue=Math.min(1,Q.v/210),re=Y?1.44:.64+.41*te+.18*ue,L=V.respawn?0:V.reel?.hit?.13:Y?1.12:.55+.65*te+.21*ue,C=M?_>=4?.4:.68:p?.68:1;d.g.gain.setTargetAtTime(L*C,z,.085),d.s.playbackRate.setTargetAtTime(re,z,Y?.08:.3)}P("gun")?(m=V.time,p||(p=w("gun",1.95,0,0,!0)),(!M||_<4)&&(t(163,53,.114,.46),t(6200,880,.047,.43,!0)),p||t(5200,420,.08,.45,!0)):p&&(V.time-m>.092||V.hot||V.respawn)&&(p.stop(),p=null,w("gun",.95,0,1.935));for(let z of V.missiles)z.host!==Q||z.pending||(r.has(z)||(r.add(z),t(1900,85,.124,.45,!0)),z.lit&&!a.has(z)&&(a.add(z),t(2900,210,.61,.59,!0),w("launch",2.3,z.slot%2?.43:-.43)||t(5800,165,.69,.76,!0)));if(!V.reel){if(V.respawn){g=null,M&&S();return}if(V.incoming&&(!K.incoming||!E.incoming&&i.incoming))B("incoming",5,4);else if(V.hunter?.hp&&!K.hunted)B("six",4,10);else if(K.respawn)B("respawn",3);else if(K.site&&!V.zone?.site.hp)B("radar",3);else if(P("calls"))B("support",3);else if(P("kills"))B(V.kills%2?"splash":"kill",2,9);else if(V.zone?.owner&&V.zone.owner!==K.owner)B(V.zone.owner>0?"capture":"lost",2);else if(V.mark&&V.mark.id===V.endless?.order?.id&&K.mark!==V.mark.id)B("priority",2);else if(V.endless?.leg>K.leg)B("reinforce",2);else if(g&&!M&&n.currentTime>=y){let z=g;g=null,z.until>n.currentTime&&B(z.id,3)}else!T&&V.time>.22&&V.time<1.7&&i.checkin&&(T=!0,B("checkin",1))}}return{stop:U,update:H,ready:()=>!!(i.engine&&i.gun&&i.launch),status:()=>({decoded:Object.keys(i).length,field:c.status(),active:s.size+c.status().active,latest:A,events:o,engine:d?.s.playbackRate.value,gun:!!p})}}function Qm(){Jm();let n,e,t=0,i,s,o,r,a,c={},l=!0;function h(){if(!(!l||!window.AudioContext)){if(!i){i=new AudioContext,o=i.createGain(),o.gain.value=.56;let d=i.createDynamicsCompressor();d.threshold.value=-5,d.knee.value=4,d.ratio.value=15,d.attack.value=.002,d.release.value=.115,o.connect(d),d.connect(i.destination),e=$m(i,o,u),s=i.createBuffer(1,Math.floor(i.sampleRate*.85),i.sampleRate);let g=s.getChannelData(0);for(let p=0;p<g.length;p++)g[p]=2*Math.random()-1;r=i.createGain(),r.gain.value=0,r.connect(o),a=i.createBiquadFilter(),a.frequency.value=320,a.connect(r);let x=i.createBufferSource();x.buffer=s,x.loop=!0,x.connect(a),x.start(),n=[];for(let p of[86,89,174]){let m=i.createOscillator(),M=i.createGain();n.push({engine:m,freq:p}),m.frequency.value=p,M.gain.value=p>100?.105:.21,m.connect(M),M.connect(r),m.start()}}i.state==="suspended"&&i.resume().catch(()=>{})}}function u(d,g,x,p,m=!1){let M=i.currentTime,_=i.createGain();_.gain.setValueAtTime(1e-4,M),_.gain.exponentialRampToValueAtTime(p,M+.006),_.gain.exponentialRampToValueAtTime(1e-4,M+x),_.connect(o);let y,E;if(m){y=i.createBufferSource(),y.buffer=s;let T=i.createBiquadFilter();T.type="lowpass",y.connect(T),T.connect(_),E=T.frequency}else y=i.createOscillator(),y.type="triangle",y.connect(_),E=y.frequency;E.setValueAtTime(d,M),E.exponentialRampToValueAtTime(g,M+x),y.start(M),y.stop(M+x)}function f(d,g,x,p){if(i){r.gain.setTargetAtTime(g&&l&&!d.respawn?.17+x.boost*.21:0,i.currentTime,.08);for(let{engine:M,freq:_}of n)M.frequency.setTargetAtTime(_*(.76+.43*x.throttle+.24*x.boost),i.currentTime,.28);a.frequency.setTargetAtTime(130+x.v*2.6+x.boost*1250,i.currentTime,.11)}(!g||!l)&&c.playing&&e?.stop();let m={playing:g&&l,hunted:!!d.hunter?.hp,site:d.zone?.site.hp,owner:d.zone?.owner,mark:d.mark?.id,leg:d.endless?.leg,respawn:d.respawn,shockId:d.shockId,search:d.zone?.site.scan>0,locked:d.lock>=1||d.zone?.site.lock>=1,calls:d.calls,breaks:d.breaks,sea:d.seaHits,gun:d.shots,missile:d.missile,kills:d.kills,hit:d.hit,incoming:d.incoming,flare:d.flare,flash:d.flash,tail:d.tail>=1,dash:d.dash,pulse:d.pulse};if(g&&l&&i&&c.time<=d.time){let M=_=>m[_]>c[_];if(e.update(d,x,c,M,p),d.reel&&c.playing){for(let _ of[2.4,2.9,3.28,3.5])c.time<_&&d.time>=_&&u(940,990,.095,.22);c.time<3.65&&d.time>=3.65&&u(1450,1480,.46,.24)}if(d.reel&&M("kills")&&(u(93,36,.8,.85),u(5600,340,.28,1.3,!0),u(138,29,.81,1.05),u(2400,80,.83,1.52,!0),u(410,50,.81,1.6,!0)),M("calls")&&(u(640,890,.095,.12),u(3100,700,.13,.12,!0)),M("breaks")&&u(1400,760,.19,.16),M("tail")&&u(690,1420,.18,.2),M("dash")&&u(4800,180,.78,.64,!0),M("pulse")&&(u(1420,85,.39,.31),u(6200,900,.34,.55,!0)),M("flare")&&u(2700,680,.34,.48,!0),d.incoming&&(!c.incoming||d.time>=t)){let _=d.threat?.gap<400;t=d.time+(_?.21:.39),u(_?1310:970,750,.16,.27),u(680,440,.19,.19)}if(M("hit")&&u(1340,580,.065,.14),M("flash")&&u(860,130,.24,.62,!0),M("sea")){let _=d.effects.find(y=>y.kind==="splash"&&y.main&&y.max-y.life<.18);if(_){let E=.55/(1+(Math.hypot(x.x-_.x,x.y-_.y,x.z-_.z)/390)**2);u(730,57,.68,E,!0),u(3800,560,.53,E*.44,!0)}}if(M("kills")&&u(1040,710,.09,.095),M("search")&&u(430,820,.26,.11),!d.reel&&M("locked")&&!d.missile&&u(1180,1260,.065,.06),d.reel&&M("shockId")&&d.shock>.018){let _=d.shock;u(126,33,.55,.56*_),u(590+2750*_,88,.79,.84*_,!0),u(160,47,.8,.48*_,!0)}}c={...m,time:d.time}}return{unlock:h,enabled:()=>l,ready:()=>!i||i.currentTime>.1&&e.ready(),status:()=>({...e?.status(),clock:i?.currentTime}),update:f,toggle(){return l=!l,l?h():e?.stop(),o&&(o.gain.value=l?.56:0),l}}}var ar=()=>({h:null,p:0,held:0,intent:0});function e0(n,e,t,i,s,o){n.orbiting&&Math.hypot(i,s)>2&&(n.override=!0,n.h=e.h,n.p=e.pitch),n.intent=.22,n.dx=i,n.dy=-s;let r=t*.0105/o;n.h=Xe(e.h+Te(Xe((n.h??e.h)-e.h)+i*r,-1.4,1.4)),n.p=Te(n.p-s*r,-.73,.82)}function t0(n,e,t,i,s){t.arcade=!0,t.response=1.12;let o=i.target;if(t.dodge&&!i.evade){i.evade=3.5,i.dash=.68,i.side=Math.sign(t.bank)||Math.sign(e.yaw)||1;for(let g of i.missiles)g.target===e&&(g.target=null)}n.intent=Math.max(0,n.intent-s),t.skim||(n.override=!1,n.circle=0),i.zone&&t.skim&&(t.bank||t.pitch||t.rudder||i.dash||t.boost)&&(n.override=!0);let r=(i.op===1||i.zone&&!n.override)&&t.skim&&!t.bank&&!i.dash;if(i.zone&&n.returning&&!r&&!n.intent&&(n.h=null,n.p=e.pitch),n.returning=!!r,n.orbiting=!!(r&&i.zone),i.zone&&(i.zone.patrol=n.orbiting),r){let g=i.zone||i.ships.find(p=>p.hp&&p.z<e.z-110);if(n.h=g?Math.atan2(g.x-e.x,e.z-g.z):0,i.zone){let p=Math.hypot(e.x-g.x,e.z-g.z);n.circle||(n.circle=Math.sign(Xe(n.h-e.h))||1);let m=Math.PI/2-Math.atan2(p-410,230);n.h=Xe(n.h-n.circle*m*Te((790-p)/280,0,1))}n.p=Te(((i.zone?220:138)-e.y)/350,-.24,.24);let x=(124/(Dt[e.type]?.speed||1)-57)/103;t.gas=Te((x-e.throttle)*5,-1,1)}let a=t.bank,c=t.assist!=null,l=Te((t.assist||0)/100,0,1);c&&Rd(i,e,n,r?0:l,t.zoom);let h=c?n.precision:1;if(n.held=a?Math.min(1,n.held+s*2.6):0,(a||i.dash||t.rudder)&&(n.h=null,i.focus=0),i.dash)t.bank=1.32*i.side,t.boost=1;else if(a)t.bank=a*(.2+.84*n.held)*(h+(1-h)*n.held);else{if(!c&&!r&&o?.hp&&i.lead&&n.intent>0){let g=i.lead,x=Xe(Math.atan2(g.x-e.x,e.z-g.z)-e.h),p=Math.atan2(g.y-e.y,Math.hypot(g.x-e.x,g.z-e.z))-e.pitch;if(Math.hypot(x,p)<.146&&x*n.dx+p*n.dy>0){let m=1-Math.exp(-s*(i.tail>=1?4.5:3));n.h=Xe((n.h??e.h)+Xe(e.h+x-(n.h??e.h))*m),n.p=Lt(n.p,e.pitch+p,3,s)}}t.bank=n.h==null?0:Te(Xe(n.h-e.h)*4.3,-1,1)}if(e.turn=(i.dash?2.5:t.gas<0?1.95:1.05)*(Dt[e.type]?.turn||1),t.keyboard&&!r){let g=Math.sign(t.pitch);if(g!==n.axis&&(n.pitchTime=0),n.axis=g,g){n.pitchTime+=s;let x=Te((n.pitchTime-.09)/.44,0,1),p=c?.135*h+(.785-.135*h)*x:.205+.58*x;n.p=Te(n.p+g*s*p,Math.max(-.8,e.pitch-.145),Math.min(.88,e.pitch+.145))}}else t.pitch&&(n.p=Te(n.p+t.pitch*s*.76,-.73,.82));c&&Cd(n,e,i,t,s,t.keyboard?t.pitch:n.intent>0?n.dy:0,l),e.warning&&n.p<0&&(n.p=0);let u=i.op===2&&i.time>=28&&i.time<45&&t.skim,f=!i.zone&&i.op===0&&i.mode===1&&t.skim;(u||f)&&(n.p=0);let d=f?Te((94-e.y)/230,-.24,.18):u?Te((11-e.y)/260,-.45,.22):n.p;t.vertical=Te((d-e.pitch)*(t.keyboard&&!r?5.25:3.5),-1,1),t.pitch=Te(t.vertical*2,-1,1)}function n0(n){let t=new $o;t.setAttribute("position",new ct([0,-1,0,1,-1,0,0,1,0,1,1,0],3)),t.setIndex([0,1,2,2,1,3]);let i=d=>{let g=new mi(new Float32Array(784),4);return t.setAttribute(d,g.setUsage(ms)),g},s=i("head"),o=i("tail"),r={value:720},a=new wt({uniforms:{height:r},transparent:!0,blending:Gs,depthWrite:!1,toneMapped:!1,vertexShader:`
  uniform float height;
  attribute vec4 head,tail;
  varying vec4 shape;
  void main(){
   vec3 a=(viewMatrix*vec4(tail.xyz,1.)).xyz;
   vec3 b=(viewMatrix*vec4(head.xyz,1.)).xyz;
   if(max(a.z,b.z)>-1.){gl_Position=vec4(2.,2.,2.,1.);shape=vec4(0.);return;}
   vec2 delta=b.xy/b.z-a.xy/a.z;
   vec2 axis=length(delta)>.00001?normalize(-delta):vec2(0.,1.);
   vec2 normal=vec2(-axis.y,axis.x);
   float u=position.x;
   float radius=clamp(2.+height*.33/(-b.z),2.4,8.)*(head.w>1.5?.63:1.);
   gl_Position=projectionMatrix*vec4(mix(a,b,u),1.);
   gl_Position.xy+=(normal*position.y+axis*(u-.5)*.85)*radius*2./height*
     vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.)*gl_Position.w;
   shape=vec4(u,position.y,head.w,tail.w);
  }`,fragmentShader:`
  varying vec4 shape;
  void main(){
   float u=shape.x,y=abs(shape.y);
   float a=smoothstep(0.,.72,u)*(1.-smoothstep(.88,1.,u));
   float edge=exp(-4.6*y*y),core=exp(-42.*y*y);
   vec3 hue=shape.z<.5?vec3(1.,.42,.074):shape.z<1.5?vec3(1.,.115,.026):vec3(1.,.52,.16);
   vec3 color=hue*(.41*edge+core)+vec3(1.,.94,.68)*core*u*u;
   gl_FragColor=vec4(color,a*shape.w);
  }`}),c=new Ze(t,a);c.frustumCulled=!1,c.renderOrder=3,n.add(c);let l=0;function h(d,g,x,p,m,M,_,y,E=1){l>=196||(s.setXYZW(l,d,g,x,y),o.setXYZW(l++,d-p*_,g-m*_,x-M*_,E))}function u(d){l=0,r.value=d}function f(){c.visible=!!l,t.instanceCount=l,l&&(s.needsUpdate=o.needsUpdate=!0)}return{begin:u,line:h,finish:f}}function i0(n,e,t,i){if(!n.muzzle||!e.hp)return;let s=n.time-n.muzzle.time;if(s>.14)return;let o=bl(e,n.muzzle.side),r=Math.sin(e.h),a=Math.cos(e.h),c=Math.max(0,1-s/.052)**2;if(c){let l=2.6+1.3*Math.sin(n.shots*4.2);for(let h=0;h<5;h++){let u=l*h*.25;t(o.x+r*u,o.y+Math.sin(e.pitch)*u,o.z-a*u,-(2.4-.25*h),1,.7,.2,c)}t(o.x,o.y+.16,o.z,1.4,1,.97,.68,c),t(o.x,o.y+.2,o.z,5.4,1,.47,.08,.26*c)}if(!i)for(let l=0;l<3;l++){let h=s*(35+16*l);t(o.x-r*h+a*Math.sin(n.shots+l)*h*.09,o.y+.32+s*6,o.z+a*h,-(.82+h*.28),.52,.49,.45,.28*(1-s/.14))}}function s0(n,e,t,i,s){let o=1-e/n.max,r=n.serial*2.4;if(n.kind==="shrapnel"){let h=(1-Math.exp(-5*e))*.2,u=n.x+n.vx*h,f=n.y+n.vy*h-4.905*e*e,d=n.z+n.vz*h;e<.085&&i(u,f,d,11,1,.86,.53,1-e/.085),i(u,f,d,-(6+17*e),.35,.29,.26,.67*o);for(let g=0;g<(t?5:11);g++){let x=r+g*2.4,p=31+26*Math.sin(3.12*x),m=Math.sin(x)*p-n.dx*29,M=Math.cos(x)*p,_=Math.sin(2.34*x)*p-n.dz*29;s(u+m*h,f+M*h,d+_*h,m,M,_,Math.min(.066,e),2,o)}return}let a=n.kind==="spout",c=1-Math.exp(-6*e),l=a?10:4;for(let h=0;h<(t?6:14);h++){let u=r+h*2.4,f=h/14,d=(1+4*f)*c,g=n.x+d*Math.sin(u)+n.dx*c*6*f,x=n.z+d*Math.cos(u)+n.dz*c*6*f,p=n.y+l*(1-f)*c*o;i(g,p,x,-(2.4+4*e),a?.85:.5,a?.94:.37,a?1:.22,o*.85),a&&!t&&i(g,p*1.25+.6,x,.84,.93,.97,1,o)}}function va(n,e,t,i,s){let o={noiseMap:s,eye:{value:new F},thrust:{value:0},burn:{value:0},time:{value:0},cheap:{value:!1}},r=new bn(5,4,23).translate(0,0,11.5),a=new wt({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,blending:Gs,uniforms:o,vertexShader:"varying vec3 pt;void main(){pt=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec3 pt;uniform vec3 eye;uniform sampler2D noiseMap;uniform float time,burn,thrust;uniform bool cheap;
 void main(){
 vec3 dir=normalize(pt-eye);
 vec3 h=(vec3(2.5,2.,11.5)-sign(dir)*(pt-vec3(0.,0.,11.5)))/max(abs(dir),vec3(.0001));
 float reach=1.15+4.8*thrust+16.4*burn;
 float stride=min(h.x,min(h.y,h.z))/(cheap?11.:24.);
 vec3 sum=vec3(0.);
 float jitter=fract(dot(gl_FragCoord.xy,vec2(.75488,.56984)));
 for(int i=0;i<24;i++){
  if(cheap&&i==11)break;
  vec3 p=pt+dir*stride*(float(i)+.38+.24*jitter);
  float t=p.z/reach;
  if(t>1.||t<0.)continue;
  vec3 n=texture2D(noiseMap,vec2(p.z*.031-time*.92,p.y*.12+p.x*.051+time*.057)).rba-.5;
  float fire=smoothstep(.04,.94,burn);
  float bands=cos(2.13*p.z+.032*p.z*p.z-.18*sin(time*28.));
  float pinch=1.+.23*bands*fire;
  vec2 q=p.xy+n.yz*(.035+1.32*t*t);
  vec2 section=vec2(.91-.44*t,.23+.21*burn+.31*smoothstep(0.,1.6,p.z)-.26*t*t);
  float r=length(q/section)*pinch;
  float hot=exp(-r*r*3.8)*(1.+.84*bands*fire);
  float cone=1.-smoothstep(.1,1.,t+.54*n.x*t);
  vec3 gas=mix(vec3(1.,.28,.042),vec3(.08,.39,1.),smoothstep(.04,.7,burn));
  gas=mix(gas,vec3(.51,.21,1.),fire*smoothstep(.35,.96,t));
  vec3 plume=gas*(exp(-r*r*1.8)*(.36+.43*burn)+.068*exp(-.66*r*r));
  plume+=vec3(.68,.96,1.)*hot*(.17+1.62*fire);
  plume+=vec3(1.,.46,.09)*exp(-p.z*1.7-r*r);
  sum+=plume*stride*cone*(.43+.78*thrust+.52*burn)*(1.+.43*n.x);
 }
 gl_FragColor=vec4(1.-exp(-sum),0.);
 }`}),c=new Ze(r,a);return c.position.set(e,t,i),n.add(c),(l,h,u)=>{c.updateWorldMatrix(!0,!1),c.worldToLocal(o.eye.value.copy(l.position)),o.time.value=h.time+e*.31,o.burn.value=h.boost,o.thrust.value=h.throttle,o.cheap.value=u}}function Pl(n,e,t,i){let s=[];for(let o=0;o<n.length;o++){let r=n[o],a=n[(o+1)%n.length],c=t*(r[i]-e),l=t*(a[i]-e);if(c>=0&&s.push(r),c*l<0){let h=c/(c-l);s.push(r.map((u,f)=>u+(a[f]-u)*h))}}return s}function Lu(n,e,t=0){let i=["position","normal","color"],s=t===2?e?7:3.6:e?6:2.5,o=i.map(h=>n.getAttribute(h)),r=n.index,a=[[],[],[]];function c(h){let u=r?r.getX(h):h;return o.flatMap(f=>[f.getX(u),f.getY(u),f.getZ(u)])}function l(h,u){for(let f=2;f<u.length;f++)a[h].push(u[0],u[f-1],u[f])}for(let h=0;h<(r?r.count:o[0].count);h+=3){let u=[c(h),c(h+1),c(h+2)];u.some(f=>f[t]<-s)&&l(0,Pl(u,-s,-1,t)),u.some(f=>f[t]>s)&&l(2,Pl(u,s,1,t)),l(1,Pl(Pl(u,-s,1,t),s,-1,t))}return a.map(h=>{let u=new mt;return i.forEach((f,d)=>{let g=new Float32Array(3*h.length);for(let x=0;x<h.length;x++)for(let p=0;p<3;p++)g[x*3+p]=h[x][d*3+p];u.setAttribute(f,new ut(g,3))}),u.normalizeNormals(),u})}function r0(n,e,t){let i={},s=[],o=new dn({vertexColors:!0,color:13089723,side:Ft,roughness:.81});for(let[u,f]of Object.entries(e))i[u]=Lu(f.geometry,u==="heavy");for(let u=0;u<Au;u++){let f=new Ze(i.line[1],o);f.visible=!1,f.frustumCulled=!1,n.add(f),s.push(f)}let r={},a=[];for(let[u,f]of Object.entries(i))r[u]=Lu(f[1],u==="heavy",2);for(let u=0;u<12;u++){let f=new Ze(r.line[0],o);f.visible=!1,f.frustumCulled=!1,a.push(f),n.add(f)}let c=new Hs(16747321,0,410,2);n.add(c);let l=Array.from({length:4},()=>new it);t.rings={value:l},t.ringCount={value:0},t.blastLight={value:new it};let h=new F;return(u,f,d,g)=>{let x=0,p=0;for(let _ of u.pieces){let y=Math.hypot(_.x-f.x,_.z-f.z,_.y-f.y);if((y>1900||d&&_.side&&y>640)&&_.source!==u.lastWreck)continue;let E=s[x++];if(E.visible=!0,E.geometry=i[_.type][_.side+1],E.rotation.set(_.pitch,-_.h,-_.roll,"YXZ"),E.position.copy(_).sub(h.set(_.offset,0,0).applyQuaternion(E.quaternion)),!_.side&&_.sections&&p+2<=a.length){E.geometry=r[_.type][1];for(let T of _.sections){let A=a[p++];if(A.geometry=r[_.type][T.sign+1],A.visible=T.y>0,A.rotation.set(T.pitch,-T.h,T.roll,"YXZ"),A.position.copy(T).sub(h.set(0,0,T.offset).applyQuaternion(A.quaternion)),T.y>0&&T.age<1.43){let b=1-T.age/1.43;g(T.x,T.y,T.z,-(2+b*3),1,.62,.2,b),g(T.x-T.dx*.055,T.y-T.dy*.055,T.z-T.dz*.055,-6,.19,.17,.15,b*.48)}}}_.side&&d||o0(_.trail,_.age,!!_.side,d,g)}for(let _=p;_<a.length;_++)a[_].visible=!1;for(let _=x;_<s.length;_++)s[_].visible=!1;let m=0,M=0;t.ringCount.value=0;for(let _=u.effects.length-1;_>=0;_--){let y=u.effects[_],E=y.max-y.life;if(y.kind==="fire"&&E<.82){let T=Math.min(1,E*36+.2)*Math.exp(-5*E),A=T/(1500+(f.x-y.x)**2+(f.y-y.y)**2+(f.z-y.z)**2);A>m&&(m=A,c.position.copy(y).addScaledVector({x:y.vx,y:y.vy,z:y.vz},(1-Math.exp(-3.8*E))/3.8),M=T*y.size)}y.kind==="splash"&&t.ringCount.value<4&&l[t.ringCount.value++].set(y.x,-y.z,E,y.strength)}c.intensity=M*56e3,t.blastLight.value.set(c.position.x,c.position.y,-c.position.z,M)}}function o0(n,e,t,i,s){let o=i?2:1;for(let r=0;r<n.length;r+=o){let a=n[r],c=e-a.t;if(c>=1.36)continue;let l=(t?.53:1)*(.91+.19*Math.sin(15*a.t)),h=(1-c/1.36)*(t?.26:.48),u=a.x+c*(3+3*Math.cos(4*a.t)),f=a.y+c*(11+3*Math.sin(6*a.t)),d=(1-Math.min(1,c*3.6))*Math.max(0,1-e/(t?1.1:5.8));s(u,f,a.z,-l*(9+c*21),.15+.13*c,.134+.11*c,.135+.1*c,h),d>0&&(s(u,f,a.z,-l*(8+c*9),1,.49,.12,h*d),s(u,f,a.z,l*3.6,1,.51,.12,d*.54))}}function a0(n,e,t,i){e<1.36&&(n.main||!t)&&o0(n.trail,n.age+e,!n.main,t,i);let s=n.strength,o=n.kind==="splash",r=Math.max(0,1-e/n.max),a=t?16:n.main?42:22;for(let c=0;c<a;c++){let l=e-c%7*.021;if(l<0)continue;let h=c*2.4+n.h,u=s*(6+c*17%27)*(1-Math.exp(-l*1.2)),f=o?Math.min(110,n.horizontal)*.24*(1-Math.exp(-2*l)):u*.68,d=n.x+Math.sin(h)*u+Math.sin(n.h)*f,g=n.z-Math.cos(h)*u-Math.cos(n.h)*f;if(o){let x=Math.min(33,n.vertical*.62)*(.35+.14*(c%6))*Math.sqrt(s),p=n.y+x*l-4.905*l*l;if(p<0)continue;let m=3.4+s*(3+4*Math.sin(c)**2)+l*3;i(d,p,g,-m,.76,.87,.94,r*.87),i(d,p+m*.5,g,m*.56,.86,.95,1,r*.65),!t&&c%2===0&&i(d,Math.max(1,p-x*.15),g,-m*1.2,.65,.74,.82,r*.57)}else i(d,n.y+s*(5+l*(4+c%12)),g,-s*(9+21*l),c%3?.34:1,.26,.18,r*(c%3?.64:Math.max(0,1-l*2)))}}function c0(n,e,t,i,s){let o=n.size,r=n.h,a=Math.cos(r),c=Math.sin(r),l=n.seed,h=(1-Math.exp(-3.8*e))/3.8,u=n.x+n.vx*h,f=n.y+n.vy*h,d=n.z+n.vz*h,g=Math.max(0,1-e/n.max),x=o*(2+11*(1-Math.exp(-4*e)));for(let p=0;p<(t?8:15);p++){let m=p*2.399+l,M=Math.sin(m)*x,_=Math.cos(m)*x,y=h*(.18+.155*(p%5)),E=u+a*M-n.vx*y,T=f+_-n.vy*y+13*e,A=d+c*M-n.vz*y,b=Math.max(0,1-e/(.48+.12*(p%5))),w=x*(1.1+.21*(p%4));i(E,T,A,-w*(1.3+e),.125+.18*b,.135+.06*b,.14,.52*g*Math.min(1,e*3.5)),b&&i(E,T-3*e,A,-w*1.65,1,.42,.09,Math.sqrt(b))}if(e<.62){let p=1-e/.62;i(u,f,d,-x*2.3,1,.54,.15,p),i(u,f,d,x*3.2,1,.48,.12,.39*p)}if(e<.85)for(let p=0;p<(t?11:22);p++){let m=l+p*2.399,M=18+p*31%49,_=Math.cos(m)*M,y=Math.sin(m)*M,E=Math.sin(p*7.31)*M,T=(1-Math.exp(-1.48*e))/1.48,A=1-e/.85,b=_+n.vx,w=E+n.vy,S=y+n.vz;s(n.x+b*T,n.y+w*T-4.905*e*e,n.z+S*T,b,w-9.81*e,S,Math.min(T,.04*A),2,A*1.48)}e<.21&&i(u,f,d,o*(36+e*110),1,.855,.52,Math.exp(-e*17))}function l0(n,e){let{shell:t,prism:i,bake:s}=n,o=e==="drone",r=e==="heavy",a=r?4609121:o?6714235:3359832,c=r?8950163:o?13078098:12665380;o?(t(0,0,[[-6,0,0],[-2,1.5,1.1],[3,1,.72],[4,0,0]],a,8),t(0,.75,[[-3,.04,.08],[-1,.56,.59],[1,.26,.31],[2,0,0]],1517110,6)):r?(t(0,0,[[-18,0,0],[-16,1.75,1.66],[-11,2.7,2.56],[-3,3.8,2.86],[7,3.23,2.1],[14,1.1,1.18],[17,0,0]],a,12),t(0,1.88,[[-15,0,0],[-13,1.48,1.15],[-9,1.63,1.3],[-5,0,0]],727592)):(t(0,0,[[-14,0,0],[-5,1.08,1.02],[2,1.72,1],[8,1,.64],[10,0,0]],a),t(0,.72,[[-9,0,0],[-6,.74,1.06],[-4,.68,1.15],[-2,0,0]],596782));for(let l of[-1,1]){let h=(u,f,d,g)=>i(u.map(([x,p])=>[l*x,p]),d,f,g);if(o)h([[2,-2.9],[5.6,.64],[5.6,.87],[2,-2.67]],.316,.04,12043726),h([[2.75,2.62],[4,2.14],[5,2.51],[4,2.32],[2.75,2.81]],.318,.04,1779507),h([[0,-6],[8.9,2.8],[8,4],[4,2.7],[2,4.1],[0,3]],-.2,.51,a),h([[0,-4],[5.5,2.1],[1,1]],.31,.06,3556438),h([[6.1,.5],[7.1,1.5],[6.3,3.36],[5.24,3.02]],.32,.07,c),t(l*.87,0,[[.2,.2,.4],[3,.7,.6],[4,.63,.48],[4.01,0,0]],1581352,6);else if(r){h([[1,-10],[24,2],[24,5.4],[13,5.7],[6,8.3],[1,8]],-.52,1.02,a),h([[2,-9.2],[23,2.02],[15,.14],[3,-6]],.5,.08,c),h([[2,1],[14,4.7],[6,7],[2,7]],.51,.11,2832457),h([[19,.1],[20,.55],[20,5.45],[19,5.48]],.52,.12,12023353),h([[.5,8],[10,14],[9.5,16],[1,15]],.43,.5,a),i([[0,5],[6,12],[6,14],[0,13]],.4,0,a,Math.PI/2-l*.36,l*2),h([[9,4.18],[18.5,3.57],[18.5,3.7],[9,4.33]],.53,.05,1976630),h([[13,1],[15,2.4],[13,1.9],[11,2.4]],.54,.05,12767704);for(let u=0;u<5;u++)h([[10,u*.32],[11.5,u*.32+.36],[11.5,u*.32+.49],[10,u*.32+.13]],.56,.05,2175296);for(let u of[5,8.4])t(l*u,-.53,[[-5,1.32,1.08],[-3,1.6,1.47],[5,1.62,1.45],[9,1.28,1.14]],3160646,8),t(l*u,-.53,[[-5.02,0,0],[-5,1.31,1.06],[9,1.26,1.13],[10,1.17,1.07],[10.01,0,0]],1186080,8)}else{h([[.5,-5],[3,-2],[10,6.3],[10,7.8],[1,7.7]],-.25,.48,a),h([[1,-1],[8,6.6],[2,5.3]],.23,.07,6518664),h([[7.7,3.75],[8.65,4.9],[8.7,7.78],[7.76,7.75]],.23,.1,c),h([[2,6.9],[7.7,6.9],[7.7,7.1],[2,7.1]],.27,.06,1384749),h([[4.7,3.2],[6.1,4.32],[4.75,3.91],[3.5,4.32]],.32,.04,14015200);for(let u=0;u<5;u++)h([[2.3,u*.33+.2],[3.25,u*.33+.84],[3.25,u*.33+1.01],[2.3,u*.33+.37]],.35,.05,1516074);h([[.5,-7.8],[4.8,-4],[4.6,-3.2],[1,-4]],.4,.26,8623004),i([[0,1],[4.4,6.1],[4.5,8.2],[0,7.4]],.2,.1,a,Math.PI/2-l*.47,l*1.68),t(l*1.38,-.14,[[-5,0,0],[-4,.86,.82],[3,1.14,1.1],[8,.88,.84]],4016983),t(l*1.38,-.14,[[8,.9,.85],[9,.8,.74],[9.01,0,0]],1055013)}}return s()}function h0(n,e,t,i,s){if(!n.bots.length)return;let o=Math.round(-e.z/1840);for(let r=o-2;r<=o+2;r++){let a=-1840*r-850,c=r%2?-1:1,l=((n.time+r*6.77+442)%17+17)%17,h=(l-8)*202*c,u=435+97*Math.sin(l*.51+r),f=a+122*Math.cos(l*.52),d=Math.hypot(h-e.x,u-e.y,f-e.z);if(d>3900||d<400||(h-e.x)*Math.sin(e.h)-(f-e.z)*Math.cos(e.h)<-500)continue;let g=Math.min(1,(3900-d)/1150,l*.7,(17-l)*.8,(d-400)/520),x=-63*Math.sin(l*.52),p=Math.atan2(202*c,-x),m=Math.atan2(49*Math.cos(l*.51+r),202),M=l-9.7;for(let _=0;_<3;_++){let y=_>0;if(!y&&M>0)continue;let E=h-[0,322,430][_]*c,T=u+[0,51,105][_],A=f+[0,84,180][_];s(E,T,A,p,m,c*.45*Math.sin(l*.52),y!==!!(r%2),g);let b=t?15:26;for(let w=0;w<b;w++){let S=w/b,U=l-S*2.15;i(E-202*c*(l-U),T+97*(Math.sin(U*.51+r)-Math.sin(l*.51+r)),A+122*(Math.cos(U*.52)-Math.cos(l*.52)),(t?36:22)+S*32,.89,.92,.96,g*(t?.11:.17)*(1-S))}if(_===1&&M<0&&l>3&&l%1.6<.99)for(let w=0;w<9;w++){let S=(l*3.8-w*.021)%1;i(E+S*(h-E),T+S*(u-T)+Math.sin(l*32)*7,A+S*(f-A),6,1,.69,.22,g*(1-w*.09))}}if(M>0&&M<5.1){let _=343.4*c,y=a+122*Math.cos(9.7*.52),E=435+97*Math.sin(9.7*.51+r),T=t?20:36;for(let A=0;A<T;A++){let b=Math.max(0,M-A*3/T);if(b<=0||b>4.4)continue;let w=29+54*A/T;i(_+c*298*(1-Math.exp(-b*.65))+16*b,E-24*b*b+9*Math.sin(b*6),y+b*34,-w,A<2?1:.17,.18,.18,.72*(1-A/T)*g)}M<.85&&i(_,E,y,125+M*83,1,.63,.21,g*(1-M/.85))}}}function wi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,c=new mt,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in o){let u=u0(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<r[h].length;++x)d.push(r[h][x][f]);let g=u0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function u0(n){let e,t,i,s=-1,o=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new ut(r,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Du(n,e){if(e===Yh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Zr||e===oa){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Zr)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=n.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var sM=.37;function rM(){let n=document.createElement("canvas");n.width=384,n.height=1536;let e=n.getContext("2d");e.scale(3.84,4),e.translate(50,192),e.fillStyle="#424953",e.fillRect(-50,-192,100,384);function t(r,a,c,l,h){e.fillStyle=h,e.fillRect(r,a,c,l)}for(let r=0;r<28e3;r++)t(Math.random()*100-50,Math.random()*384-192,.09+Math.random()*.6,Math.random()*1.3,r%2?"#83889721":"#11172823");for(let r=-180;r<=180;r+=5)t(-50,r,100,.07,"#a1a5ab55");for(let r=-45;r<=45;r+=5)t(r,-180,.055,360,"#070f1c59");let i="#e7e7d9",s="#f0b549";for(let r=0;r<2;r++){e.save(),r&&(e.translate(-10,0),e.rotate(.123));let a=r?-45:-170,c=r?174:48;for(let l of[-13,13])t(l,a,.53,c-a,i),t(l+1,a,.24,c-a,r?s:i);t(-.26,a,.52,c-a,s);for(let l=a;l<c;l+=6)t(-1.14,l,.52,3.2,i);for(let l=0;l<550;l++)t((Math.random()-.5)*12,Math.random()*118+c-138,.11,Math.random()*21,"#141d2740");e.restore()}for(let r of[82,91,100,109])t(-20,r,39,.22,"#121922");e.font="bold 18px Arial",e.fillStyle=i,e.fillText("08",-10,-138);for(let r of[-1,1]){for(let a=-112;a<148;a+=23)t(r*28,a,7*r,.26,s),t(r*28,a,.28,17,i);for(let a=-165;a<166;a+=6)t(18*r,a,.52,3.5,i)}for(let r=0;r<15;r++)t(-13+r*1.8,159,.75,7,i);for(let r=0;r<2;r++)e.strokeStyle=i,e.lineWidth=.45,e.beginPath(),e.arc(-30,80+r*30,9,0,Math.PI*2),e.stroke(),e.font="bold 10px Arial",e.fillText("H",-33.5,84+r*30);t(13,-32,23,105,"#09122169");let o=new ki(n);return o.colorSpace=Ut,o.anisotropy=4,o}function d0(){let n=new Bt,e=[],t=[];n.rotation.y=sM;let i=7569285,s=10332329,o=3687244,r=1648431;function a(p,m,M,_,y,E=0,T=!1){let A=p.index?p.toNonIndexed():p;A.deleteAttribute("uv"),A.rotateY(E),A.translate(m,M,_);let b=new Oe(y),w=new Float32Array(A.attributes.position.count*3);for(let S=0;S<w.length;S+=3)b.toArray(w,S);A.setAttribute("color",new ut(w,3)),(T?t:e).push(A)}function c(p,m,M,_,y,E,T,A,b=!1){a(new bn(_,y,E),p,m,M,T,A,b)}function l(p,m,M,_,y,E){a(new Fs(_*.82,_,y,10),p,m,M,E)}let h=[[-23,177],[24,177],[31,161],[31,108],[43,92],[43,7],[34,-10],[34,-86],[24,-106],[22,-162],[16,-178],[-16,-178],[-23,-162],[-25,-116],[-43,-79],[-45,64],[-37,82],[-36,138]];function u(p,m,M,_,y){let E=[];for(let A=0;A<h.length;A++){let[b,w]=h[A],[S,U]=h[(A+1)%h.length],B=[b*M,p,w*(.8+.2*M)],H=[b*_,m,w*(.8+.2*_)],V=[S*M,p,U*(.8+.2*M)],Q=[S*_,m,U*(.8+.2*_)];E.push(...B,...H,...V,...H,...Q,...V)}let T=new mt;T.setAttribute("position",new ct(E,3)),T.computeVertexNormals(),a(T,0,0,0,y)}u(-2,1.6,.58,.63,5582378),u(1.6,13,.63,.76,o),u(13,19,.76,.97,i),u(19,21,.97,1,r),u(21,22,1,1,s);let f=new Oi(h.map(([p,m])=>new Se(p,-m))),d=new qo(f),g=d.attributes.uv;for(let p=0;p<g.count;p++)g.setXY(p,.5+g.getX(p)/100,.5+g.getY(p)/384);d.rotateX(-Math.PI/2);let x=new Ze(d,new dn({map:rM(),roughness:.83,side:Ft}));x.position.y=22,n.add(x);for(let p=0;p<h.length;p++){let[m,M]=h[p],[_,y]=h[(p+1)%h.length],E=Math.hypot(_-m,y-M);for(let T=0;T<E;T+=6){let A=m+(_-m)*T/E,b=M+(y-M)*T/E;c(A,22.2,b,.43,.29,.65,p<10?9760767:16759650,0,!0),c(A*.94,17,b*.98,2.1,1.55,2.9,r)}}for(let p of[-1,1])for(let m of[-65,-27,35,81,135]){let M=p*(m>100?31:p<0?43:38);c(M,17,m,8,3,15,i),c(M,18.6,m,8.4,.65,15.2,o),l(M,20,m,2.1,3,s),a(new us(1.55,10,6),M,21,m,13226446)}for(let[p,m,M,_,y,E,T]of[[27,29,25,14,14,51,i],[27,37,27,12,9,39,s],[27,45,31,9,8,20,i],[27,49,30,12,1,21,r]])c(p,m,M,_,y,E,T);for(let[p,m,M,_]of[[34,12,19,32],[40,20,17,29],[46,29,15,22]]){c(27,p,m,M,2.8,_,r),c(27,p+1.58,m,M+1,.6,_+1,s);for(let y of[-1,1])for(let E=-_/2;E<_/2;E+=2.8)c(27+y*M/2,p,m+E,.32,3,.32,s)}l(27,57,32,1,19,o);for(let p=0;p<4;p++)c(27,51+p*3.8,32,14-p*2,.48,3,s),l(22+p*3,53+p*3.8,32,.15,9,r);c(27,66,32,11,2.7,.75,o,.35),c(27,69,32,.65,.65,.65,16728352,0,!0);for(let p of[1,46,60])l(27,37,p,1.4,13,i),a(new us(2.9,14,10),27,44,p,14081754);for(let[p,m,M]of[[-34,-54,1],[-34,-35,1],[-34,-16,1],[-34,3,1],[-34,22,1],[26,106,-1],[26,128,-1],[25,-67,-1],[25,-48,-1]]){c(p,22.1,m,12,.08,9,o),c(p,23.2,m,13,1.12,1.84,s);for(let _ of[-1,1])c(p-M*1.2,23.2,m+2.7*_,4.5,.44,5.7,i,_*M*-.43),c(p-M*5,24.25,m+_,2.2,2.6,.29,o);c(p+M*3,23.9,m,3,.77,1,r)}for(let p=0;p<4;p++)c(-26,22.8,41+6*p,2.5,1.55,4,14519075);return n.add(new Ze(wi(e),new dn({vertexColors:!0,side:Ft,roughness:.7}))),n.add(new Ze(wi(t),new rn({vertexColors:!0}))),n}function p0(n){let e=n.map(([t,i,s,o,r,a,c,l=0])=>{let h=new bn(t,i,s).rotateY(l).translate(o,r,a),u=new Oe(c),f=h.attributes.position.count,d=new Float32Array(f*3);for(let g=0;g<f;g++)u.toArray(d,g*3);return h.setAttribute("color",new ut(d,3)),h});return wi(e)}function oM(){let{shell:n,prism:e,boxes:t,bake:i}=cr();function s(o,...r){n(0,0,r.map(([a,c])=>[a,c,c]),o,24)}s(2504778,[-2.13,0],[-2.08,.075],[-1.95,.118]),s(13752275,[-1.95,.118],[-1.76,.162],[-1.38,.188],[-1.22,.19],[1.67,.19]),s(2437442,[1.67,.192],[1.86,.177],[1.99,.158]),s(10389363,[1.96,.164],[2.01,.165],[2.01,.121]),s(1580323,[2.01,.121],[1.84,.108],[1.8,0]);for(let[o,r,a]of[[-1.22,.044,3488325],[-1.07,.091,16159529],[-.53,.026,5397856],[.18,.016,7634820],[.83,.087,8934210],[1.04,.048,3425621],[1.64,.035,4478049]])s(a,[o,.194],[o+r,.194]);for(let o=0;o<4;o++){let r=(o+.5)*Math.PI/2;e([[.18,.67],[.53,1.38],[.53,1.69],[.18,1.56]],.024,-.012,6322057,r),e([[.18,1.58],[.53,1.71],[.53,1.82],[.18,1.78]],.018,-.009,2305590,r),e([[.18,-.96],[.38,-.64],[.38,-.51],[.18,-.59]],.021,-.01,7702930,r)}return t([[.062,.038,1.82,0,.192,.48,8359572],[.041,.02,1.41,0,.215,.53,12502724]]),i()}function cr(){let n=[];function e(o,r){let a=o.index?o.toNonIndexed():o;a.deleteAttribute("uv"),a.computeVertexNormals();let c=new Oe(r),l=new Float32Array(a.attributes.position.count*3);for(let h=0;h<l.length;h+=3)c.toArray(l,h);a.setAttribute("color",new ut(l,3)),n.push(a)}function t(o,r,a,c,l=10){let h=[],u=([d,g,x,p=0],m)=>[o+g*Math.cos(m*2*Math.PI/l),r+p+x*Math.sin(m*2*Math.PI/l),d];for(let d=1;d<a.length;d++)for(let g=0;g<l;g++){let x=a[d-1],p=a[d];h.push(...u(x,g),...u(x,g+1),...u(p,g),...u(p,g),...u(x,g+1),...u(p,g+1))}let f=new mt;f.setAttribute("position",new ct(h,3)),e(f,c)}function i(o,r,a,c,l=0,h=0){let u=new Oi(o.map(([f,d])=>new Se(f,-d)));e(new Xo(u,{depth:r,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateZ(l).translate(h,a,0),c)}function s(o){n.push(p0(o).toNonIndexed().deleteAttribute("uv"))}return{shell:t,prism:i,boxes:s,bake:()=>wi(n)}}function f0(n=!1){let{shell:e,prism:t,boxes:i,bake:s}=cr();e(0,0,[[-11,0,0],[-7,.69,.7],[-3,1.38,1.08],[2,1.85,.97],[7,.75,.65],[8,0,0]],4740706),e(0,.72,[[-7,0,0],[-5,.67,.85],[-3,.65,.94],[-.8,0,0]],1057588);for(let o of[-1,1]){let r=(a,c,l,h)=>t(a.map(([u,f])=>[u*o,f]),c,l,h);if(r([[.7,-5],[9.6,2],[9.65,3.6],[1.2,3.1]],.28,-.05,6714755),r([[1.2,-3.8],[7.8,2.6],[3.7,1.8]],.06,.24,3753297),r([[7.86,1],[8.43,1.46],[8.5,3.5],[7.98,3.5]],.07,.24,11294251),r([[1,3.4],[5.6,7.4],[5.4,8.1],[1,7.5]],.24,-.3,4806250),t([[0,2.4],[3.1,5.9],[3.2,7.4],[0,6.8]],.18,.3,3161681,Math.PI/2-o*.42,o*1.6),e(o*1.39,-.08,[[-3.9,0,0],[-3.3,.69,.66],[1.1,1.03,.91],[6.8,.84,.82]],3425105),e(o*1.39,-.08,[[6.75,.84,.82],[8,.68,.7],[8.01,0,0]],1252132),n){let a=o*1.39;e(a,-.08,[[7.2,.81,.79],[7.4,.85,.84],[7.9,.76,.74],[8.05,.73,.72]],8751507,24),e(a,-.08,[[8.05,.74,.72],[8.11,.62,.61],[8.13,0,0]],1054238,24);for(let c=0;c<16;c++){let l=c*Math.PI/8;i([[.074,.075,.62,a+.784*Math.cos(l),-.08+.773*Math.sin(l),7.69,3553606]])}for(let c=0;c<5;c++)i([[.47,.065,.085,a,.798,2+c*.21,1846066]]);r([[4.3,2.16],[7.7,2.43],[7.8,3.29],[4.18,3.09]],.032,.239,3622742),r([[3,-.91],[6.3,1.37],[4.3,.55]],.036,.244,11058113),r([[3.1,-.62],[5.8,1.2],[3.5,.15]],.036,.282,3097425),t([[1.15,4.4],[1.43,4.72],[1.43,7.09],[1.15,7.06]],.206,.3,14731929,Math.PI/2-o*.42,o*1.6),i([[.3,.28,2.6,o*6.05,-.21,1.85,2373188],[.27,.27,3.9,o*6.05,-.45,1.6,11122878]])}i([[.18,.24,2.7,o*9.54,.12,2.9,3884364]])}return s()}function aM(){let{prism:n,boxes:e,bake:t}=cr(),i=[[0,-82],[9,-48],[11,-18],[11,62],[8,72],[-8,72],[-11,62],[-11,-18],[-9,-48]];n(i,10,-2,2634819),n(i,.45,8,5924465),n([[0,-33],[8,-21],[8,43],[-8,43],[-8,-21]],6,8.5,4543849),e([[13,6,25,0,17,-10,5137264],[14,1.6,9,0,20,-18,727846],[11,2,9,0,21.8,-18,4543589],[4,13,5,0,26,-6,4871784],[1,11,1,0,35,-6,2569281],[12,.67,2,0,29,-6,2107697],[7,2.7,7,0,9.6,-48,6584196],[.75,.74,10,0,11,-55,2176064],[8,4,9,0,16,21,3030093],[9,1,9,0,18.5,21,1910065],[11,.1,1,0,8.51,59,12104867],[1,.1,10,0,8.51,54,12104867]]);let s=[],o=14935513,r=2371905,a=8754588,c=(l,h,u,f,d,g,x,p=0)=>s.push([f,d,g,l,h,u,x,p]);c(0,8.52,55,18,.1,23,3358278);for(let l=0;l<32;l++){let h=l*Math.PI/16;c(7*Math.cos(h),8.64,55+7*Math.sin(h),.29,.09,1.47,o,-h)}c(0,8.69,55,4,.09,.7,o);for(let l of[-1,1]){c(l*2,8.68,55,.64,.09,6,o),c(l*8.9,8.69,54,.18,.1,21,15906636),c(l*8.1,11,19,.32,4,21,a),c(l*7.2,17,-9,.36,2,17,r),c(l*6,25,-6,.17,12,.17,r),c(l*4,32,-6,.2,5,.2,a),c(l*2.15,17,21,3,4,7,r),c(l*4,31,-6,3.6,1.7,.5,a);for(let h=0;h<11;h++)c(l*8.14,12,20+h*1.7,.39,.54,.98,r);for(let h=0;h<25;h++)c(l*10.35,8.7,-17+h*3.1,.16,.6,2.7,h%4?a:15906636);for(let h=0;h<5;h++)c(l*(1+h*1.24),20,-22.56,.15,1.9,.2,a);for(let h=0;h<3;h++)c(l*9,11,-8+h*9,1.45,2.1,5.7,3953246)}for(let l=0;l<6;l++)for(let h=-2;h<=2;h++)c(h*1.32,8.66,-41+l*1.36,1.16,.24,1.2,r);c(0,11.5,43.2,10,4.6,.45,r);for(let l=0;l<7;l++)c(0,10+l*.55,43.5,9,.19,.28,a);return c(0,16,35,6,3,8,a),c(0,18,35,3.5,2,3.5,r),c(0,18,40,.36,.36,8,r),e(s),t()}function m0(n,e,t){let i=new dn({vertexColors:!0,roughness:.65}),s=new Oe,o=new F,r=i.clone();r.roughness=.48,r.metalness=.38,r.onBeforeCompile=O=>{O.vertexShader=`varying vec3 shapePos;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 shapePos=position;`),O.fragmentShader=`varying vec3 shapePos;
`+O.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec3 u=shapePos;
   u.x=abs(u.x);
   vec2 panel=vec2(u.x*.43,u.z*.34-.15*u.x);
   panel.x+=floor(panel.y)*.37;
   vec2 seam=abs(fract(panel+.5)-.5);
   vec2 cut=1.-smoothstep(.002+fwidth(panel)*.23,.005+fwidth(panel)*.85,seam);
   float grain=fract(sin(dot(floor(u.xz*62.),vec2(12.9898,78.233)))*43758.);
   diffuseColor.rgb*=1.-.24*max(cut.x,cut.y)+.09*(grain-.5);
   diffuseColor.rgb*=.97+.06*fract(dot(floor(panel),vec2(.331,.617)));
  `)};let a={};for(let O of["line","drone","elite","heavy"]){let J=new Wn(O==="line"?f0():l0(cr(),O),i,O==="line"?44:26);J.frustumCulled=!1,a[O]=J,n.add(J)}let c=new Ze(f0(!0),r);n.add(c);let l=[-1,1].map(O=>va(c,O*1.39,-.08,8.14,t.field)),h={time:0,boost:0,throttle:0},u=r0(n,a,t);t.vessel={value:new it};let f=d0();n.add(f);let d=new Wn(aM(),i,8);d.frustumCulled=!1,n.add(d);let g=[[21,14,91,0,0,0,4213080],[16,5,26,0,8,-13,1714748],[8,2,16,0,11,-14,15561526]];for(let O of[-1,1])g.push([71,7,25,39*O,0,1,5465206,-O*.36],[18,12,62,41*O,1,7,3225417],[15,8,4,41*O,1,39,16745017],[15,4,44,74*O,0,12,5791856],[3,12,17,44*O,8,21,5396070]);let x=cr();x.boxes(g.slice(1,3)),x.shell(0,0,[[-62,0,0],[-32,12,6],[-7,17,10],[36,14,9],[55,5,5],[56,0,0]],3226960,8);for(let O of[-1,1])x.prism([[7*O,-36],[80*O,6],[76*O,20],[54*O,16],[31*O,24],[8*O,20]],5,-3,5792886),x.prism([[11*O,-28],[61*O,0],[56*O,8],[12*O,-10]],1,2,3095890),x.prism([[17*O,6],[50*O,40],[42*O,43],[10*O,27]],3,0,4478312),x.shell(41*O,1,[[-28,0,0],[-11,9,7],[27,10,9],[39,8,5],[40,0,0]],2306883,8),x.shell(74*O,0,[[-16,0,0],[-3,5,5],[29,6,5],[32,0,0]],3360087,8),x.prism([[0,-5],[14,22],[13,31],[0,21]],2,5,4345958,O*1.06,O*41),x.boxes([[15,7,3,41*O,1,39,16740916],[9,3,2,74*O,0,31,15310424]]);let p=new Ze(x.bake(),i);n.add(p);let m=new St,M=new Wn(oM(),i,48);M.frustumCulled=!1,n.add(M);let _=0;function y(O,J,D,de){_>=48||(m.position.copy(O),m.rotation.set(J,-D,-de,"YXZ"),m.updateMatrix(),M.setMatrixAt(_++,m.matrix))}let E=[];for(let O=0;O<4;O++){let J=Ru({id:-1},O);E.push([.23,.68,1.44,J.x,-.53,J.z,3754325],[.34,.1,2.02,J.x,-.83,J.z,1910830])}for(let O of[-1,1]){let J=nr.x*O,D=nr.y,de=nr.z;E.push([.53,.42,2.1,J,D-.1,de+1.56,3160385],[.26,.26,.92,J,D,de+.46,1383201],[.32,.31,.16,J,D,de+.14,8874315])}e.add(new Ze(p0(E),i));function T(O){let J=cr();for(let de of[-1,1]){let he=de*(O?4.02:12.75),ye=O?.21:-.31,fe=Math.PI/2-de*(O?.47:.94),Ee=O?2.84:2.04,we=O?-1.52:2.56,I=O?3.35:4.86,v=(k,G,Z=.12)=>J.prism(k,Z,ye,G,fe,he);v([[0,we],[Ee,I-.94],[Ee,I+.07],[0,I-.31]],3425104),v([[.12,we+.61],[Ee*.77,I-1.03],[Ee*.7,I-.69],[.12,I-.85]],5465976,.14),v([[Ee*.84,I-1],[Ee*.96,I-.89],[Ee*.96,I+.02],[Ee*.84,I-.02]],O?13863496:7844034,.145),v([[.15,I-.75],[Ee*.74,I-.56],[Ee*.7,I-.12],[.16,I-.34]],1845298,.15),O&&J.shell(de*4.04,.26,[[-2.4,0,0],[-.51,.51,.39],[2.27,.31,.31],[3.4,.03,.02]],3622232,8)}let D=new Ze(J.bake(),i);return e.add(D),D}let A=T(!0),b=T(!1);function w(O){let J=cr();if(!O){let de=(he,ye,fe)=>J.prism(he,ye,.32,fe,Math.PI/2,.08);de([[0,-2],[3.1,2.12],[3.35,4.7],[0,4.22]],.16,4606011),de([[2.44,1.42],[3.1,2.11],[3.35,4.7],[2.66,4.58]],.2,14321459),de([[.42,3.17],[2.42,3.66],[2.5,4.52],[.42,4.22]],.22,2896179)}for(let de of[-1,1]){let he=(ye,fe,Ee,we)=>J.prism(ye.map(([I,v])=>[de*I,v]),Ee,fe,we);if(O){let ye=Math.PI/2-.62*de,fe=(Ee,we,I)=>J.prism(Ee,we,.06,I,ye,de*4.7);fe([[0,-2.2],[3.8,2.1],[4.1,4.04],[0,3.35]],.16,1320757),fe([[.21,-1.64],[3.48,2.08],[3.56,2.83],[.21,1.76]],.19,5535369),fe([[2.7,.86],[3.27,1.51],[3.48,3.9],[2.9,3.78]],.21,3458773),J.shell(de*4.72,.06,[[-3,0,0],[-1.2,.4,.52],[2,.48,.46],[4,.06,.06]],2504770,10),he([[1,-5.84],[5.75,-2.47],[5.68,-2.1],[1,-3.16]],.05,.14,3098195),he([[1.9,-4.97],[5.62,-2.42],[4.38,-2.79]],.2,.02,10412009),he([[7.38,1.81],[11.4,4],[8.55,5.72],[4.5,4.42]],-.17,.17,2307658),he([[7.6,4.66],[10.92,4.1],[8.5,5.51]],.01,.035,6326680)}else J.shell(de*10.83,-.55,[[.82,0,0],[1.42,.29,.3],[4.9,.31,.33],[5.92,0,0]],6315079,10),J.shell(de*10.83,-.55,[[1.45,.301,.31],[1.8,.312,.316]],14058285,10),he([[.12,2.1],[4.8,5.04],[4.74,6.12],[.12,4.68]],-.09,.18,4277811),he([[3.7,4.56],[4.04,4.79],[4,5.81],[3.7,5.72]],.1,.02,14385442)}let D=new Ze(J.bake(),r);return e.add(D),D}let S=w(!0),U=w(!1),B=new Bt,H={time:0,boost:0,throttle:1};n.add(B);let V=va(B,0,0,0,t.field),Q={},K={},P=new F,N=n0(n),z=N.line,Y=Object.values(a),te=3500,ue=new Float32Array(te*3),re=new Float32Array(te*4),L=new Float32Array(te),C=new mt;for(let[O,J,D]of[["position",ue,3],["tone",re,4],["diameter",L,1]])C.setAttribute(O,new ut(J,D).setUsage(ms));let oe=new oi(new Uint8Array(128*128),128,128,ps),ee=317;for(let O=0;O<128*128;O++)ee=1664525*ee+1013904223>>>0,oe.image.data[O]=ee>>>24;oe.wrapS=oe.wrapT=un,oe.magFilter=zt,oe.minFilter=on,oe.generateMipmaps=!0,oe.needsUpdate=!0;let ge={value:1},ze=new Fi(C,new wt({uniforms:{height:ge,turbulence:{value:oe}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 tone;attribute float diameter;uniform float height;varying vec4 c;varying vec3 puff;
 void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;
 puff=vec3(position.xz*.001,diameter);
 gl_PointSize=clamp(abs(diameter)*height/max(1.,-v.z),1.,205.);c=tone;}`,fragmentShader:`uniform sampler2D turbulence; varying vec4 c;varying vec3 puff;
 void main(){
  vec2 p=2.*gl_PointCoord-1.;float d=dot(p,p);if(d>1.)discard;
  if(puff.z>=0.){gl_FragColor=vec4(c.rgb,c.a*(1.-smoothstep(.04,1.,d)));return;}
  vec2 uv=p*.022+puff.xy;
  float n=.54*texture2D(turbulence,uv).r+.3*texture2D(turbulence,uv*2.41).r+.16*texture2D(turbulence,uv*6.7).r;
  float density=smoothstep(.04,.73,1.27*n-.67*d)*(1.-smoothstep(.66,1.,d));
  vec3 rgb=c.rgb*(.48+n);
  if(c.r>.95){
   float heat=clamp(n*1.6-.48*d+.32*c.a-.24,0.,1.);
   rgb=mix(vec3(.27,.063,.018),vec3(1.,.32,.035),smoothstep(.12,.62,heat));
   rgb=mix(rgb,vec3(1.,.98,.73),smoothstep(.55,.98,heat));
  }
  gl_FragColor=vec4(rgb,c.a*density);
 }`}));ze.frustumCulled=!1,n.add(ze);let le;function Ue(O,J,D,de,he,ye,fe,Ee){le>=te||(ue[le*3]=O,ue[le*3+1]=J,ue[le*3+2]=D,re[le*4]=he,re[le*4+1]=ye,re[le*4+2]=fe,re[le*4+3]=Ee,L[le++]=de)}return(O,J,D,de,he,ye)=>{if(c.visible=he?.kind==="ally",c.visible){c.position.copy(he),c.rotation.set(he.pitch,-he.h,-he.roll,"YXZ"),h.time=O.time,h.throttle=Math.min(1,he.v/174),h.boost=Math.min(.83,Math.max(.04,(he.v-130)/100));for(let v of l)v(ye,h,de)}if(le=0,ge.value=D,S.visible=J.type===3,U.visible=J.type===4,A.visible=J.type===2,b.visible=J.type===1,e.visible=J.hp>0&&!O.preview,e.scale.set(Al(J),1,El(J)),_=0,e.visible)for(let v=0;v<4;v++)J.spent&1<<v||y(ga(J,v),eo(J),J.h,J.roll);f.visible=!1;let fe=0,Ee=1100,we=null;t.vessel.value.w=0;for(let v of O.ships){let k=Math.hypot(v.x-J.x,v.z-J.z);(v.protected||O.zone)&&v.hp&&k<Ee&&(Ee=k,we=v,t.vessel.value.set(v.x,-v.z,v.id===42||v.carrier?2.25:1,1))}for(let v of O.ships){if(v.protected&&v.hp<2){if(!v.sunk||O.time-v.sunk<9)for(let k=0;k<24;k++){let G=(k/24+O.time*.28)%1;Ue(v.x+G*42,13+G*118,v.z+G*16,-(14+G*54),.14,.14,.14,.8*(1-G))}if(!v.hp&&v.y<-115)continue}if(v===O.ships[2]||O.ships.length<3&&v===O.ships[0])f.visible=Math.hypot(v.x-J.x,v.z-J.z)<3100,f.position.copy(v),f.rotation.set(v.list*.38||0,-v.h,v.list||0,"YXZ");else{if(Math.hypot(v.x-J.x,v.z-J.z)>3100)continue;m.position.copy(v),m.rotation.set(v.list*.38||0,-v.h,v.list||0,"YXZ"),m.updateMatrix(),d.setMatrixAt(fe++,m.matrix)}if(v.hp&&v!==we&&Math.hypot(J.x-v.x,J.z-v.z)<2300)for(let k=0;k<28;k++){let G=k*5+O.time*18%5;for(let Z of[-1,1]){let W=Z*(10+G*.24);Ue(v.x+W*Math.cos(v.h)-Math.sin(v.h)*(G+65),1,v.z+W*Math.sin(v.h)+Math.cos(v.h)*(G+65),9+.18*G,.82,.95,1,.18*(1-k/28))}}}if(d.count=fe,d.instanceMatrix.needsUpdate=!0,p.visible=!!O.core?.hp,p.visible){p.position.copy(O.core),p.rotation.set(O.core.pitch,-O.core.h,-O.core.roll,"YXZ");for(let v of[-1,1]){let k=new F(41*v,1,41).applyQuaternion(p.quaternion).add(p.position);Ue(k.x,k.y,k.z,40,1,.32,.04,.75),Ue(k.x,k.y,k.z,17,1,.95,.65,1)}}for(let v of Y)v.count=0;for(let v of[...O.bots,J])if(v.hp){if(v!==J&&v.kind!=="core"){if(m.position.copy(v),m.rotation.set(v.pitch,-v.h,-v.roll,"YXZ"),m.updateMatrix(),v!==he){let G=a[Eu(v)],Z=G.count++;G.setColorAt(Z,s.set(v.hitUntil>O.time&&v.hitUntil-O.time>.33?16758125:v.rank==="ace"?16737873:v.rank==="elite"?16759175:v.team?16777215:10017535)),G.setMatrixAt(Z,m.matrix)}if(!v.team||!de&&Math.abs(v.x-J.x)+Math.abs(v.z-J.z)<750)for(let G=1;G<31;G++){let Z=G*1.95;for(let W of[-1,1]){let ce=W*(v.kind==="heavy"?22:8.7);Ue(v.x+ce*Math.cos(v.h)*Math.cos(v.roll)-Math.sin(v.h)*Z,v.y-ce*Math.sin(v.roll)-Z*Math.sin(v.pitch),v.z+ce*Math.sin(v.h)*Math.cos(v.roll)+Math.cos(v.h)*Z,2.6+.078*Z,.93,.93,1,.15*(1-G/31))}}if(v===he)continue;let k=v.kind==="heavy"?10:v.rank==="drone"?4:v.skill>=2?9:8;for(let G of[-1,1]){let Z=G*(v.kind==="heavy"?7:v.rank==="drone"?.87:1.38);Ue(v.x-k*Math.sin(v.h)+Z*Math.cos(v.h)*Math.cos(v.roll),v.y-Z*Math.sin(v.roll)-k*Math.sin(v.pitch),v.z+k*Math.cos(v.h)+Z*Math.sin(v.h)*Math.cos(v.roll),v.kind==="heavy"?5:2.7,1,.58,.25,1)}}if(v.part||v.hp<v.max*.45||v===J&&J.hp<45)for(let k=1;k<22;k++){let G=k*3+O.time*70%3,Z=(v.wing||0)*7;Ue(v.x-G*Math.sin(v.h)+Z*Math.cos(v.h),v.y+G*.12-G*Math.sin(v.pitch)-Z*Math.sin(v.roll),v.z+G*Math.cos(v.h)+Z*Math.sin(v.h),2+G*.19,.09,.1,.12,.68-k*.03)}}B.visible=!1;for(let v of O.missiles){if(v.pending||(y(v,v.pitch,v.h,v.roll),!v.lit||v.burn===0))continue;let k=v.burn??1;for(let W=Math.min(v.path.length,de?12:21)-1;W>=1;W--){let ce=v.path[W];Ue(ce.x,ce.y,ce.z,-(.51+W*.22),.81,.84,.87,.36*k*(1-W/22)),!de&&W<10&&Ue(ce.x,ce.y,ce.z,-(.36+W*.089),.88,.85,.79,.34*k*(1-W/10))}let G=2.13*Math.cos(v.pitch);if(Ue(v.x-G*Math.sin(v.h),v.y-2.13*Math.sin(v.pitch),v.z+G*Math.cos(v.h),1.28,1,.45,.11,.42*k),!B.visible&&ye.position.distanceToSquared(v)<2500&&(!de||O.reel)){B.visible=!0,B.rotation.set(v.pitch,-v.h,v.roll,"YXZ"),B.position.copy(v).add(P.set(0,0,2.005).applyQuaternion(B.quaternion)),B.scale.set(.168,.27,.61*k),H.time=O.time,H.throttle=.94,H.boost=.044,V(ye,H,de);continue}let Z=de?7:15;for(let W=Z;W>=0;W--){let ce=W/Z,xe=2.01+ce*k*(3.55+.32*Math.sin(O.time*82)),ve=xe*Math.cos(v.pitch);Ue(v.x-ve*Math.sin(v.h),v.y-xe*Math.sin(v.pitch),v.z+ve*Math.cos(v.h),.49-.27*ce,1,.97-.61*ce,.83-.76*ce,k*(.98-.77*ce))}}for(let v of O.payloads){let k=Math.atan2(v.dy,Math.hypot(v.dx,v.dz));y(v,k,v.h,0);let G=de?6:14;for(let Z=0;Z<G;Z++){let W=Z*.4/G;Ue(v.x-v.dx*W,v.y-v.dy*W-4.905*W*W,v.z-v.dz*W,1.45+3*W,1,v.decoy?.94:.52,v.decoy?.88:.21,.83*(1-Z/G))}}M.count=_,M.instanceMatrix.needsUpdate=!0,N.begin(D),i0(O,J,Ue,de);for(let v of O.rounds)z(v.x,v.y,v.z,v.dx,v.dy,v.dz,Math.min(42,1e3-v.life),0,v.serial%3===0?.74:1),Ue(v.x,v.y,v.z,1.05,1,.91,.45,.81);for(let v of O.traces){let k=Math.min(1,1-v.life/.105+.05),G=v.to.x-v.from.x,Z=v.to.y-v.from.y,W=v.to.z-v.from.z,ce=Math.hypot(G,Z,W)||1,xe=v.from.x+G*k,ve=v.from.y+Z*k,Fe=v.from.z+W*k;z(xe,ve,Fe,G/ce,Z/ce,W/ce,Math.min(19,ce*k),v.team),Ue(xe,ve,Fe,1.5,1,v.team?.41:.91,.28,.94)}let I=O.zone?.site;if(I&&I.downAt!=null){let v=O.time-I.downAt;for(let k=0;k<(de?11:22);k++){let G=(O.time*.89+k*.29)%6;G>v||Ue(I.x+1.7*G+Math.sin(3*G+k)*G,I.y-4+G*8,I.z-1.8*G,-(9+G*5),.16,.165,.17,(1-G/6)*.56)}v<12&&Ue(I.x,I.y-2,I.z,-12-3*Math.sin(13*O.time),1,.62,.21,.87*(1-v/12))}u(O,J,de,Ue);for(let v of O.effects){let k=v.max-v.life,G=k/v.max;if(v.kind==="shrapnel"||v.kind==="spout"||v.kind==="grit"){s0(v,k,de,Ue,z);continue}if(v.kind==="splash"||v.kind==="dust"){a0(v,k,de,Ue);continue}if(v.kind==="beam"){let Z=de?65:120;for(let W=0;W<Z;W++){let ce=W/Z;Ue(J.x+(v.x-J.x)*ce,J.y+(v.y-J.y)*ce,J.z+(v.z-J.z)*ce,5+ce*24,.4,.9,1,(1-G)*.84)}}else if(v.kind==="fire")c0(v,k,de,Ue,z);else if(v.kind==="impact"||v.kind==="spark"){let Z=v.kind==="spark",W=1-Math.exp(-k*7),ce=(Z?14:7)*W;for(let xe=0;xe<(Z?12:6);xe++){let ve=xe*2.4+v.x,Fe=Math.sin(ve)*ce+(v.vx||0)*W/7,me=Math.cos(ve)*ce+(v.vy||0)*W/7,Pe=Math.sin(ve*3)*ce+(v.vz||0)*W/7;z(v.x+Fe,v.y+me-4.905*k*k,v.z+Pe,Fe,me,Pe,.43*(1-G),2,1.6*(1-G))}}else if(v.kind==="flare")for(let Z of v.ports){let W=k-Z.delay;if(W<0)continue;let ce=Math.max(0,1-W/1.87);ca(Z,W,Q),ca(Z,Math.max(0,W-.046),K),Q.y>0&&ce&&(z(Q.x,Q.y,Q.z,Q.x-K.x,Q.y-K.y,Q.z-K.z,1,2,ce*2.5),Ue(Q.x,Q.y,Q.z,.88,1,.96,.72,ce),Ue(Q.x,Q.y,Q.z,3.6,1,.51,.12,.2*ce));let xe=de?18:46;for(let ve=1;ve<xe;ve++){let Fe=.91*(ve/xe)**1.35,me=W-Fe;if(me<0)break;ca(Z,me,K);let Pe=(1-ve/xe)*(1-G);Ue(K.x+Fe*Math.sin(me*15),K.y+Fe*2,K.z,-(1.23+Fe*6),.82,.84,.86,.49*Pe),ve<5&&Ue(K.x,K.y,K.z,-.64,1,.5,.15,ce*Pe*.46)}}}N.finish();for(let v of Y)v.material=O.preview?r:i;if(O.preview){let v=a[O.preview];m.position.copy(J),m.rotation.set(0,0,0),m.updateMatrix(),v.setColorAt(0,s.set(16777215)),v.setMatrixAt(0,m.matrix),v.count=1}h0(O,J,de,Ue,(v,k,G,Z,W,ce,xe,ve)=>{let Fe=a.line;m.position.set(v,k,G),m.rotation.set(W,-Z,-ce,"YXZ"),m.updateMatrix(),m.matrix.scale(o.setScalar(1.3*ve)),Fe.setColorAt(Fe.count,s.set(xe?10017535:16777215)),Fe.setMatrixAt(Fe.count++,m.matrix)});for(let v of Y)v.visible=v.count>0,v.visible&&(v.instanceColor.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0);if(C.setDrawRange(0,le),le)for(let v of Object.values(C.attributes))v.clearUpdateRanges(),v.addUpdateRange(0,le*v.itemSize),v.needsUpdate=!0}}function g0(n,e,t){let i={value:0},s={value:0},o={value:0},r={value:new F},a={value:new F},c={value:new it},l=new Set;n.traverse(g=>{g.isMesh&&l.add(g.material)});for(let g of l){if(!g.isMeshStandardMaterial||g.emissiveIntensity>1||g.name==="Burner")continue;let x=g.name==="Ceramic";if(x){g.metalness=.81,g.roughness=.91,g.normalScale.multiplyScalar(1.22),g.color.setRGB(.85,.913,.98);for(let p of[g.map,g.normalMap,g.roughnessMap])p&&(p.anisotropy=4)}g.customProgramCacheKey=()=>x?"armor04":"trim04",g.onBeforeCompile=p=>{p.uniforms.shot=i,p.uniforms.ace=o,p.uniforms.paint=s,p.uniforms.glint=r,p.uniforms.skyCover=a,p.uniforms.seaFill=c,p.vertexShader=`varying vec3 loc;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 loc=position;`),p.fragmentShader=`varying vec3 loc; uniform float paint,ace,shot; uniform vec3 skyCover,glint; uniform vec4 seaFill;
`+p.fragmentShader,x&&(p.fragmentShader=p.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    float edge=1.-smoothstep(.02,.19,abs(loc.z+7.18-.772*abs(loc.x)));
    float seal=1.-smoothstep(.005,.042,abs(abs(loc.x)-4.98));
    float zone=smoothstep(1.35,3.9,loc.z)*(1.-smoothstep(.76,1.24,abs(abs(loc.x)-2.8)));
    roughnessFactor=clamp(roughnessFactor-.09*seaFill.z-.04*seaFill.x+.085*zone-.16*edge-.08*seal,.265,.93);
    float stripe=abs(abs(loc.x)-10.4-.32*loc.z);
    if(paint>.5 && paint<5.5 && (stripe<.68||abs(stripe-1.05)<.10)){
     diffuseColor.rgb=paint<1.5?vec3(.96,.33,.028):paint<2.5?vec3(.18,.72,1.):vec3(.88,.044,.025);

     roughnessFactor=.47;
    }
    if(paint>6.5){
     float r=abs(loc.x);
     float chevron=abs(r-8.6+.72*loc.z);
     diffuseColor.rgb*=vec3(.21,.26,.39);
     if(r>12.4-.47*loc.z)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.76,.8),.79);
     if(chevron<.65||abs(chevron-1.2)<.12||abs(r-2.6+.14*loc.z)<.19)
       diffuseColor.rgb=vec3(.98,.47,.046);
     roughnessFactor=.39;
    }else if(paint>5.5){
     float r=abs(loc.x);
     float zig=r+.57*loc.z;
     float slash=abs(zig-9.3);
     diffuseColor.rgb*=vec3(.34,.42,.6);
     if(zig>9.3)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.74,.84),.85);
     if(slash<.59||abs(slash-1.)<.105)diffuseColor.rgb=vec3(.16,.86,.49);
     if(abs(r-2.15-.12*loc.z)<.13)diffuseColor.rgb=vec3(.45,1.,.65);
     roughnessFactor=.43;
    }else if(paint>3.5){
     bool elite=paint<4.5;
     diffuseColor.rgb*=elite?vec3(.42,.78,1.04):vec3(.94,.75,.46);
     if(stripe<.67||abs(stripe-1.05)<.10)diffuseColor.rgb=elite?vec3(.04,.77,.89):vec3(.97,.43,.052);
     if(elite&&abs(loc.x)<1.8)diffuseColor.rgb*=.48;
     roughnessFactor=elite?.49:.88;
    }
    if(ace>.5&&abs(loc.x)>12.2&&abs(loc.x)<13.15){diffuseColor.rgb=vec3(1.,.57,.09);roughnessFactor=.34;}
    diffuseColor.rgb*=vec3(1.)+edge*.24-seal*.24-zone*vec3(.08,.13,.17);
   `)),p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
    float cover=mix(skyCover.y,loc.x<0.?skyCover.x:skyCover.z,min(1.,abs(loc.x)/12.));
    vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
    vec3 reflected=reflect(-normalize(vViewPosition),normal);
    float seaFacing=1.-smoothstep(-.35,.48,inverseTransformDirection(reflected,viewMatrix).y);
    float wave=mix(glint.y,loc.x<0.?glint.x:glint.z,min(1.,abs(loc.x)/12.));
    float ripple=.64*wave+.36*(.5+.5*sin(dot(loc.xz,vec2(.7,1.4))+seaFill.y));
    outgoingLight*=mix(vec3(1.),vec3(.35,.46,.59),cover);
    outgoingLight+=seaFill.x*mix(vec3(.02,.088,.132),vec3(.16,.069,.031),seaFill.w)
     *(.26+.81*seaFacing+.42*max(0.,-nWorld.y))*(.36+1.25*ripple)*(1.-.68*cover);
    outgoingLight=mix(outgoingLight,vec3(.48,.60,.72),seaFill.z*.31);
    vec3 port=loc-vec3(sign(shot)*6.55,.23,-3.36);
    outgoingLight+=vec3(1.,.275,.028)*abs(shot)*3.4/(1.+dot(port,port));
    #include <opaque_fragment>
   `)}}let h=new F,u={time:0},f=a.value,d=-1;return(g,x,p)=>{i.value=n.userData.shot||0,o.value=n.userData.ace?1:0,s.value=n.userData.paint||0;let m=g.time<=d;if(!m&&g.time-d<(p?1/25:1/50))return;let M=m?0:g.time-d;d=g.time;for(let _=0;_<3;_++){h.set((_-1)*12,0,0).applyQuaternion(n.quaternion).add(n.position);let y=g.y<85?oo(t,h.x,-h.z,g.time):0;r.value.setComponent(_,Ks.lerp(r.value.getComponent(_),Ks.clamp(.5+.26*y,0,1),m?1:-Math.expm1(-10*M))),u.time=g.time;let E=0,T=x?.125:.2;for(let b=0;b<5;b++){u.y=201+50*b+(g.deck||0);let w=(u.y-h.y)/T;w<0||(u.x=h.x+.38*w,u.z=h.z-w,E+=e(u)*Math.min(1,w*.018))}let A=Math.min(.97,(1-Math.exp(-.75*E))*.76+g.cloud*.68);f.setComponent(_,Ks.lerp(f.getComponent(_),A,m?1:-Math.expm1(-8*M)))}return c.value.set(Math.exp(-Math.max(0,g.y-6)/26),.035*g.x-.027*g.z+g.time*.6,g.cloud,x),f.y}}function x0(n,e){let t=new mt,i=[],s=[],o=[],r=32,a=10;for(let u=0;u<2;u++)for(let f of[-1,1])for(let d=0;d<=a;d++)for(let g=0;g<=r;g++){let x=g/r,p=d/a,m=3.85+x*10.75,M=(9.4-5.3*x)*p,_=Math.sin(Math.PI*p)**.8*Math.sin(Math.PI*x)**.6,y=i.length/3;i.push(f*m,.46-.047*m+_*(.78+u*.71)+p*.17,-7.18+.772*m+M-.15),s.push(f*x,p,u),g<r&&d<a&&o.push(y,y+1,y+r+1,y+r+1,y+1,y+r+2)}t.setAttribute("position",new ct(i,3)),t.setAttribute("flow",new ct(s,3)),t.setIndex(o);let c={volume:{value:e},state:{value:new it},tint:{value:new Oe}},l=new wt({transparent:!0,side:Ft,depthWrite:!1,uniforms:c,vertexShader:`
 attribute vec3 flow; varying vec3 uvw; uniform vec4 state;
 void main(){
  uvw=flow;
  vec3 p=position;
  p.y+=sin(3.14159*flow.y)*(.17*sin(position.x*1.8-state.y*6.+flow.y*8.)+.48*state.x);
  p.z+=flow.y*flow.y*(state.x*3.1+.41*sin(position.x*2.1-state.y*4.));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:`
 varying vec3 uvw; uniform highp sampler3D volume; uniform vec4 state; uniform vec3 tint;
 void main(){
  float a=abs(uvw.x),b=uvw.y;
  float wing=smoothstep(0.,.15,a)*(1.-smoothstep(.66,1.,a));
  vec3 p=vec3(a*.77+state.w+step(0.,uvw.x)*.37,b*.32-state.y*.38,uvw.z*.21+state.y*.093);
  float d=texture(volume,p).r;
  float n=texture(volume,p*3.7+vec3(0.,state.y*.4,0.)).r;
  float front=.095+.12*a+.12*(d-.5);
  float u=b-front;
  float mist=smoothstep(-.08,.085,u)*(1.-smoothstep(.03,.82+.15*(n-.5),u));
  float curl=smoothstep(.25,.74,d+.51*(n-.5)+.21-.42*b);
  float ridge=exp(-100.*u*u)*(.22+.45*n);
  float streak=texture(volume,vec3(p.x*4.,p.y*.59,p.z)).r;
  float tail=smoothstep(.12,.38,b)*(1.-smoothstep(.4,1.,b))*smoothstep(.38,.7,streak+.2*n);
  float alpha=(ridge+mist*(.21+.84*curl)+.49*tail)*smoothstep(0.,.08,b)*wing*state.x*(1.-uvw.z*.38)*state.z;
  gl_FragColor=vec4(tint*(.84+.19*n+.11*ridge),min(.86,alpha));
 }`});l.forceSinglePass=!0;let h=new Ze(t,l);return h.renderOrder=2,n.add(h),(u,f,d)=>{h.visible=u.time===0||u.vapor>.012,t.setDrawRange(0,o.length/(d?2:1)),c.state.value.set(u.vapor,u.time,d?.96:.76,u.h*.02),c.tint.value.setRGB(f?1:.88,f?.862:.95,f?.74:1).multiplyScalar(1-.17*u.cloud)}}var On=128,Zn=2,_a=(n,e)=>(e&127)*On+(n&127),Uu=()=>new Float32Array(On*On),Ll=class{constructor(e){this.field=e,this.h=Uu(),this.rate=Uu(),this.foam=Uu(),this.bytes=new Uint8Array(4*On*On),this.reset()}reset(){this.h.fill(0),this.rate.fill(0),this.foam.fill(0),this.bytes.fill(0),this.cx=null,this.cz=null,this.age=100,this.carry=0,this.visible=!1,this.particles=[],this.seed=2199,this.count=[0,0],this.hits=0}rand(){return(this.seed=Math.imul(this.seed,1664525)+1013904223>>>0)/4294967296}surface(e,t,i){return oo(this.field,e,-t,i)+this.h[_a(Math.round(e/Zn),Math.round(t/Zn))]}move(e,t){let i=Math.floor(e/Zn),s=Math.floor(t/Zn),o=r=>{this.h[r]=this.rate[r]=this.foam[r]=0};if(this.cx!==null){for(let r=Math.min(i,this.cx);r<Math.max(i,this.cx);r++)for(let a=0;a<On;a++)o(_a(r+64,a));for(let r=Math.min(s,this.cz);r<Math.max(s,this.cz);r++)for(let a=0;a<On;a++)o(_a(a,r+64))}this.cx=i,this.cz=s}clearance(e){if(e.y>38)return 0;let t=14*Math.cos(e.roll),i=t*Math.cos(e.h),s=t*Math.sin(e.h),o=13*Math.sin(e.roll),r=Math.max(this.surface(e.x+i,e.z+s,e.time)+o,this.surface(e.x-i,e.z-s,e.time)-o,this.surface(e.x,e.z,e.time));return Te(r-10.8*Math.abs(Math.sin(e.roll)),0,5)}pulse(e,t,i){let s=Math.round(e/Zn),o=Math.round(t/Zn);for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++){let c=_a(s+a,o+r),l=a*a+r*r;this.rate[c]+=i*(l===0?-1:l===1?-.45:l===2?.1:l===4?.26:l===5?.17:0),l<=2&&(this.foam[c]=Math.min(1,this.foam[c]+i*.105*(1-l*.27)))}}solve(e){let t=47.088/(Zn*Zn),i=this.h,s=this.rate;for(let o=-64;o<64;o++){let r=(this.cz+o&127)*On;for(let a=-64;a<64;a++){let c=r+(this.cx+a&127);if(a===-64||a===63||o===-64||o===63){s[c]=i[c]=this.foam[c]=0;continue}let l=i[r+(c+1&127)]+i[r+(c-1&127)]+i[c+On&16383]+i[c-On&16383]-4*i[c];s[c]+=e*(t*l-1.58*s[c])}}for(let o=0;o<i.length;o++)i[o]+=e*s[o],this.foam[o]=Math.min(1,this.foam[o]*(1-e*.97)+e*Math.max(0,Math.abs(s[o])-1.3)*.19)}emit(e,t,i){let s=Math.cos(e.h),o=Math.sin(e.h),r=e.v*Math.cos(e.pitch);for(let a of[-1,1]){let c=a*10.9*Math.cos(e.roll),l=e.x+s*c-5*o,h=e.z+o*c+5*s,u=this.surface(l,h,e.time),f=e.y-10.9*a*Math.sin(e.roll)-u,d=Te((22-f)/15,0,1.32)**2*Te((r/100)**1.34,.08,2.7);if(d<.008)continue;this.age=0,this.pulse(l,h,d*t*r*.56);let g=a>0?1:0;this.count[g]+=Math.min(d,2.35)*t*(i?530:1380);let x=Math.floor(this.count[g]);this.count[g]-=x;for(let p=0;p<x&&this.particles.length<(i?1400:3600);p++){let m=this.rand(),M=a*(4+this.rand()*15)*Math.sqrt(d),_=r*t*this.rand(),y=(this.rand()-.5)*3.9;this.particles.push({x:l-_*o+s*y,y:u+.09,z:h+_*s+o*y,vx:s*M-o*3,vy:(4+m*14)*Math.sqrt(d),vz:o*M+s*3,size:.05+.66*this.rand()**3,life:0,base:u})}}}integrate(e,t){let i=0;for(let s of this.particles){let o=1-Math.exp(-e*(1.22+s.size*4));if(s.vx+=(3.2-s.vx)*o,s.vz+=(-1.2-s.vz)*o,s.vy-=9.81*e,s.vy*=1-o,s.life+=e,s.x+=s.vx*e,s.z+=s.vz*e,s.y+=s.vy*e,!(Math.abs(s.x-Zn*this.cx)>97||Math.abs(s.z-Zn*this.cz)>97||s.life>3.2)){if(s.vy<0&&s.y<=s.base+.65&&(s.base=this.surface(s.x,s.z,t),s.y<=s.base)){let r=_a(Math.round(s.x/Zn),Math.round(s.z/Zn));this.foam[r]=Math.min(1,this.foam[r]+.018),this.rate[r]+=s.vy*.002,this.hits++;continue}this.particles[i++]=s}}this.particles.length=i}step(e,t,i){if(e.y>39&&this.age>3){this.visible&&this.reset();return}for(this.move(e.x,e.z),this.age+=t,this.visible=!0,e.y<39&&this.emit(e,t,i),this.carry+=t;this.carry>=1/60-1e-9;)this.solve(1/60),this.integrate(1/60,e.time),this.carry-=1/60}pack(){let e=this.h;for(let t=0;t<e.length;t++){let i=t&-128;this.bytes[4*t]=Te(128+e[t]*60,0,255),this.bytes[4*t+1]=Te(128+60*(e[i+(t-1&127)]-e[i+(t+1&127)]),0,255),this.bytes[4*t+2]=Te(128+60*(e[t+128&16383]-e[t-128&16383]),0,255),this.bytes[4*t+3]=this.foam[t]*255}}};function y0(n,e){let t=new Ll(e.field.value),i=new oi(t.bytes,On,On);i.wrapS=i.wrapT=un,i.magFilter=i.minFilter=zt,i.needsUpdate=!0,e.contact={value:i},e.activeWake={value:0};let s=new mt,o=new ut(new Float32Array(3600*3),3).setUsage(ms),r=new ut(new Float32Array(3600*2),2).setUsage(ms);s.setAttribute("position",o),s.setAttribute("drop",r);let a={value:1},c=new wt({transparent:!0,depthWrite:!1,uniforms:{height:a,day:e.day,field:e.field},vertexShader:`
 attribute vec2 drop;uniform float height;varying float age,radius;
 void main(){
  vec4 v=viewMatrix*vec4(position,1.);
  radius=drop.x;age=drop.y;
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp((radius*(1.2+age*3.)+.045)*height/max(1.,-v.z),1.,65.);
 }`,fragmentShader:`
 varying float age,radius;uniform float day;uniform sampler2D field;
 void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float a=1.-dot(p,p);if(a<0.)discard;
  float noise=texture2D(field,p*.038+vec2(age*.17,radius)).b;
  float alpha=mix(.95,.44,smoothstep(.04,.27,radius))*smoothstep(0.,.035,age)*(1.-smoothstep(.55,1.3,age));
  gl_FragColor=vec4(mix(vec3(.85,.94,1.),vec3(1.,.81,.61),day),a*a*alpha*(.45+noise));
 }`}),l=new Fi(s,c);return l.frustumCulled=!1,n.add(l),t.draw=h=>{a.value=h,e.activeWake.value=+t.visible,t.visible&&(t.pack(),i.needsUpdate=!0);let u=t.particles.length;for(let f=0;f<u;f++){let d=t.particles[f];o.setXYZ(f,d.x,d.y,d.z),r.setXY(f,d.size,d.life)}if(s.setDrawRange(0,u),u)for(let f of[o,r])f.clearUpdateRanges(),f.addUpdateRange(0,u*f.itemSize),f.needsUpdate=!0},t}function v0(n){let e=(o,r)=>new F(o,-.019*Math.abs(o)*(1.1+.4*Math.exp(-((o/6.5)**4))),r);function t(o,r,a){let c=n.getObjectByName(o);if(!c)throw Error(o);let l=new Bt,h=a.clone().sub(r).normalize();return h.x<0&&h.negate(),n.add(l),l.position.copy(r),l.add(c),c.position.sub(r),u=>l.quaternion.setFromAxisAngle(h,-u)}let i=[];for(let o of[-1,1]){let r=o<0?"L":"R",a="Servo"+r,c=e(o*5.04,1.34),l=e(o*7.52,2.74),h=e(o*10.15,1.87),u=e(o*13.97,4.74),f=t(a+"1",c,l),d=t(a+"2",l,h),g=t(a+"Up",h,u),x=t(a+"Down",h,u),p=[1,-1].map(m=>t("Petal"+r+(m>0?"Top":"Bottom"),new F(o*2.8,(.08+m*.207)*1.48,3.8),new F(o*2.8+1,(.08+m*.207)*1.48,3.8)));i.push(m=>{let{elevator:M,aileron:_,brake:y,rudder:E}=m,T=.55*y+.57*Math.max(0,o*E);f(Te(.43*M+.23*o*_,-.45,.51)),d(Te(.3*M+.44*o*_,-.47,.52));let A=.17*M+.18*o*_;g(A+T),x(A-T);let b=-.18+.095*m.throttle+.39*m.boost;p[0](b),p[1](-b)})}let s=new Set;return n.traverse(o=>{o.material?.name==="Burner"&&s.add(o.material)}),o=>{i.forEach(r=>r(o));for(let r of s)r.emissiveIntensity=.68+o.throttle*2.1+o.boost*7,r.emissive.setRGB(1,.17+.52*o.boost,.024+.46*o.boost)}}function _0(n){let e=[],t=[-1,1],i=[];for(let r of t){let a=new mt,c=[],l=new ut(new Float32Array(60*3),3),h=new ut(new Float32Array(60*2),2);for(let d=0;d<30;d++){h.setXY(d*2,0,d/29),h.setXY(d*2+1,1,d/29);let g=d*2;d<29&&c.push(g,g+1,g+2,g+2,g+1,g+3)}a.setIndex(c),a.setAttribute("position",l),a.setAttribute("uv",h);let u=new wt({uniforms:{power:{value:0}},transparent:!0,side:Ft,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float power;void main(){float x=abs(q.x*2.-1.);gl_FragColor=vec4(.87,.94,1.,power*exp(-6.*x*x)*pow(1.-q.y,2.2));}"}),f=new Ze(a,u);f.frustumCulled=!1,n.add(f),i.push(f)}let s=null,o=(r,a)=>new F(a*14.65,-.28,4.73).multiply(r.scale).applyEuler(r.rotation).add(r.position);return(r,a,c,l,h)=>{for(let d of i)d.visible=r.hp>0;if(!r.hp){s=null,e.length=0;return}(!s||r.time===0||s.d>r.distance)&&(e.length=0,s=null);let u={d:r.distance,pos:new it(r.x,r.y,r.z,r.h),wing:t.map(d=>o(a,d))};if(!s||u.d-s.d>=2){let d=s?s.d+2:u.d;for(let g=d;g<=u.d;g+=2){let x=s?(g-s.d)/(u.d-s.d):1,p=u.pos.w;s&&(p=s.pos.w+x*Math.atan2(Math.sin(p-s.pos.w),Math.cos(p-s.pos.w))),e.unshift(s?{d:g,pos:s.pos.clone().lerp(u.pos,x).setW(p),wing:s.wing.map((m,M)=>m.clone().lerp(u.wing[M],x))}:u)}e.length>30&&(e.length=30),s=e[0]}let f=e.length;i.forEach((d,g)=>{let x=d.geometry.attributes.position;for(let p=0;p<30;p++){let m=(p?e[Math.min(p,f-1)]:u).wing[g],M=.08+p*.035;x.setXYZ(p*2,m.x-M,m.y-M*.7,m.z+M*.4),x.setXYZ(p*2+1,m.x+M,m.y+M*.7,m.z-M*.4)}x.needsUpdate=!0,d.geometry.setDrawRange(0,Math.max(0,f-1)*6),d.material.uniforms.power.value=.018+.15*Math.abs(r.roll)+.08*r.boost+.49*r.vapor+.24*Math.abs(r.pr)})}}var Dl=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)})}load(e,t,i,s){let o=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Wi.extractUrlBase(e);r=Wi.resolveURL(l,this.path)}else r=Wi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),o.manager.itemError(e),o.manager.itemEnd(e)},c=new Wr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{o.parse(l,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let o,r={},a={},c=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===A0){try{r[dt.KHR_BINARY_GLTF]=new nd(e)}catch(u){s&&s(u);return}o=JSON.parse(r[dt.KHR_BINARY_GLTF].content)}else o=JSON.parse(c.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ld(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){let u=o.extensionsUsed[h],f=o.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:r[u]=new Ou;break;case dt.KHR_DRACO_MESH_COMPRESSION:r[u]=new id(o,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:r[u]=new sd;break;case dt.KHR_MESH_QUANTIZATION:r[u]=new rd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,o){i.parse(e,t,s,o)})}};function cM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ku=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let o=t.json,c=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],l,h=new Oe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],sn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ds(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hs(h),l.distance=u;break;case"spot":l=new Jo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Zi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,o=i.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Ou=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,i){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],sn),e.opacity=r[3]}o.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",o.baseColorTexture,Ut))}return Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(i.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(a,a)}return Promise.all(o)}},Hu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}},Wu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){let a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(i.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Ut)),r.sheenRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}},Xu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(i.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}},qu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(i.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],sn),Promise.all(o)}},Yu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(i.assignTexture(t,"specularIntensityMap",r.specularTexture));let a=r.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],sn),r.specularColorTexture!==void 0&&o.push(i.assignTexture(t,"specularColorMap",r.specularColorTexture,Ut)),Promise.all(o)}},Zu=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(i.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}},ju=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(i.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}},Ju=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let o=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}},$u=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=s.images[r.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=s.images[r.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,r.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ed=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):r.ready.then(function(){let d=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},td=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=i.extensions[this.name].attributes,a=[],c={};for(let l in r)a.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new je,p=new F,m=new Hn,M=new F(1,1,1),_=new Wn(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(p,m,M));for(let y in c)if(y==="_COLOR_0"){let E=c[y];_.instanceColor=new mi(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);St.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},A0="glTF",Ma=12,M0={JSON:1313821514,BIN:5130562},nd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ma),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==A0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ma,o=new DataView(e,Ma),r=0;for(;r<s;){let a=o.getUint32(r,!0);r+=4;let c=o.getUint32(r,!0);if(r+=4,c===M0.JSON){let l=new Uint8Array(e,Ma+r,a);this.content=i.decode(l)}else if(c===M0.BIN){let l=Ma+r;this.body=e.slice(l,l+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},id=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},c={},l={};for(let h in r){let u=ad[h]||h.toLowerCase();a[u]=r[h]}for(let h in e.attributes){let u=ad[h]||h.toLowerCase();if(r[h]!==void 0){let f=i.accessors[e.attributes[h]],d=ao[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}u(d)},a,l,sn,f)})})}},sd=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rd=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Ul=class extends Bi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s*3+s;for(let r=0;r!==s;r++)t[r]=i[o+r];return t}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,p=-2*d+3*f,m=d-f,M=1-p,_=m-f+u;for(let y=0;y!==a;y++){let E=r[x+y+a],T=r[x+y+c]*h,A=r[g+y+a],b=r[g+y]*h;o[y]=M*E+_*T+p*A+m*b}return o}},lM=new Hn,od=class extends Ul{interpolate_(e,t,i,s){let o=super.interpolate_(e,t,i,s);return lM.fromArray(o).normalize().toArray(o),o}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},S0={9728:nn,9729:zt,9984:zc,9985:qr,9986:qs,9987:on},w0={33071:fi,33648:Pr,10497:un},Nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ad={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hM={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new dn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),n.DefaultMaterial}function lr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Zi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dM(n,e,t){let i=!1,s=!1,o=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(o=!0),i&&s&&o)break}if(!i&&!s&&!o)return Promise.resolve(n);let r=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;r.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(o){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),o&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function fM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pM(n){let e,t=n.extensions&&n.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fu(t.attributes):e=n.indices+":"+Fu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Fu(n.targets[i]);return e}function Fu(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function cd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gM=new je,ld=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,o=!1,r=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||o&&r<98?this.textureLoader=new Bs(this.options.manager):this.textureLoader=new Qo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){let a={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:i,userData:{}};return lr(o,a,s),Zi(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,o=t.length;s<o;s++){let r=t[s].joints;for(let a=0,c=r.length;a<c;a++)e[r[a]].isBone=!0}for(let s=0,o=e.length;s<o;s++){let r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),o=(r,a)=>{let c=this.associations.get(r);c!=null&&this.associations.set(a,c);for(let[l,h]of r.children.entries())o(h,a.children[l])};return o(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let o=e(t[s]);o&&i.push(o)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(o,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(o,r){i.load(Wi.resolveURL(t.uri,s.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,o=t.byteOffset||0;return i.slice(o,o+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let r=Nu[s.type],a=ao[s.componentType],c=s.normalized===!0,l=new a(s.count*r);return Promise.resolve(new ut(l,r,c))}let o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(r){let a=r[0],c=Nu[s.type],l=ao[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(M);_||(x=new l(a,m*d,s.count*d/h),_=new zr(x,d/h),t.cache.add(M,_)),p=new Fr(_,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),p=new ut(x,c,g);if(s.sparse!==void 0){let m=Nu.SCALAR,M=ao[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new M(r[1],_,s.sparse.count*m),T=new l(r[2],y,s.sparse.count*c);a!==null&&(p=new ut(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,b=E.length;A<b;A++){let w=E[A];if(p.setX(w,T[A*c]),c>=2&&p.setY(w,T[A*c+1]),c>=3&&p.setZ(w,T[A*c+2]),c>=4&&p.setW(w,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,o=t.textures[e].source,r=t.images[o],a=this.textureLoader;if(r.uri){let c=i.manager.getHandler(r.uri);c!==null&&(a=c)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,i){let s=this,o=this.json,r=o.textures[e],a=o.images[t],c=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(o.samplers||{})[r.sampler]||{};return h.magFilter=S0[f.magFilter]||zt,h.minFilter=S0[f.minFilter]||on,h.wrapS=w0[f.wrapS]||un,h.wrapT=w0[f.wrapT]||un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==nn&&h.minFilter!==zt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=s.images[e],a=self.URL||self.webkitURL,c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=i.getDependency("bufferView",r.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:r.mimeType});return c=a.createObjectURL(f),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let p=new Kt(x);p.needsUpdate=!0,f(p)}),t.load(Wi.resolveURL(u,o.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Zi(u,r),u.userData.mimeType=r.mimeType||mM(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let o=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),o.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=o.associations.get(r);r=o.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,c)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Vr,yn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Br,yn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||o||r){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),o&&(c.vertexColors=!0),r&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return dn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,o=i.materials[e],r,a={},c=o.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(a,o,t))}else{let u=o.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],sn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=Ft);let h=o.alphaMode||zu.OPAQUE;if(h===zu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===zu.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==rn&&(l.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new Se(1,1),o.normalTexture.scale!==void 0)){let u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==rn&&(l.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==rn){let u=o.emissiveFactor;a.emissive=new Oe().setRGB(u[0],u[1],u[2],sn)}return o.emissiveTexture!==void 0&&r!==rn&&l.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,Ut)),Promise.all(l).then(function(){let u=new r(a);return o.name&&(u.name=o.name),Zi(u,o),t.associations.set(u,{materials:e}),o.extensions&&lr(s,u,o),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function o(a){return i[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return T0(c,a,t)})}let r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=pM(l),u=s[h];if(u)r.push(u.promise);else{let f;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=o(l):f=T0(new mt,l,t),s[h]={primitive:l,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){let t=this,i=this.json,s=this.extensions,o=i.meshes[e],r=o.primitives,a=[];for(let c=0,l=r.length;c<l;c++){let h=r[c].material===void 0?uM(this.cache):this.getDependency("material",r[c].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=r[d],m,M=l[d];if(p.mode===jn.TRIANGLES||p.mode===jn.TRIANGLE_STRIP||p.mode===jn.TRIANGLE_FAN||p.mode===void 0)m=o.isSkinnedMesh===!0?new Lo(x,M):new Ze(x,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===jn.TRIANGLE_STRIP?m.geometry=Du(m.geometry,oa):p.mode===jn.TRIANGLE_FAN&&(m.geometry=Du(m.geometry,Zr));else if(p.mode===jn.LINES)m=new Uo(x,M);else if(p.mode===jn.LINE_STRIP)m=new zs(x,M);else if(p.mode===jn.LINE_LOOP)m=new No(x,M);else if(p.mode===jn.POINTS)m=new Fi(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&fM(m,o),m.name=t.createUniqueName(o.name||"mesh_"+e),Zi(m,o),p.extensions&&lr(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return o.extensions&&lr(s,u[0],o),u[0];let f=new Bt;o.extensions&&lr(s,f,o),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Wt(Ks.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Gi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Zi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,o=t.joints.length;s<o;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let o=s.pop(),r=s,a=[],c=[];for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u){a.push(u);let f=new je;o!==null&&f.fromArray(o.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Do(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],o=s.name?s.name:"animation_"+e,r=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(r.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(x))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let M=0,_=f.length;M<_;M++){let y=f[M],E=d[M],T=g[M],A=x[M],b=p[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let w=i._createAnimationTracks(y,E,T,A,b);if(w)for(let S=0;S<w.length;S++)m.push(w[S])}return new Ko(o,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(o){let r=i._getNodeRef(i.meshCache,s.mesh,o);return s.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),r})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],o=i._loadNodeShallow(e),r=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)r.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([o,Promise.all(r),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,gM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],r=o.name?s.createUniqueName(o.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),o.camera!==void 0&&a.push(s.getDependency("camera",o.camera).then(function(l){return s._getNodeRef(s.cameraCache,o.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(o.isBone===!0?h=new kr:l.length>1?h=new Bt:l.length===1?h=l[0]:h=new St,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Zi(h,o),o.extensions&&lr(i,h,o),o.matrix!==void 0){let u=new je;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,o=new Bt;i.name&&(o.name=s.createUniqueName(i.name)),Zi(o,i),i.extensions&&lr(t,o,i);let r=i.nodes||[],a=[];for(let c=0,l=r.length;c<l;c++)a.push(s.getDependency("node",r[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)o.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof yn||f instanceof Kt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(o),o})}_createAnimationTracks(e,t,i,s,o){let r=[],a=e.name?e.name:e.uuid,c=[];ys[o.path]===ys.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ys[o.path]){case ys.weights:l=gi;break;case ys.rotation:l=xi;break;case ys.position:case ys.scale:l=yi;break;default:switch(i.itemSize){case 1:l=gi;break;case 2:case 3:default:l=yi;break}break}let h=s.interpolation!==void 0?hM[s.interpolation]:Ds,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ys[o.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=cd(t.constructor),s=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)s[o]=t[o]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof xi?od:Ul;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xM(n,e,t){let i=e.attributes,s=new Nn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let h=cd(ao[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new F,c=new F;for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=cd(ao[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let r=new En;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=r}function T0(n,e,t){let i=e.attributes,s=[];function o(r,a){return t.getDependency("accessor",r).then(function(c){n.setAttribute(a,c)})}for(let r in i){let a=ad[r]||r.toLowerCase();a in n.attributes||s.push(o(i[r],a))}if(e.indices!==void 0&&!n.index){let r=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(r)}return pt.workingColorSpace!==sn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Zi(n,e),xM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?dM(n,e.targets,t):n})}function E0(n){let e=document.createElement("canvas");e.width=128,e.height=192;let t=e.getContext("2d"),i=7244,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;t.fillStyle="#726458",t.fillRect(62,6,4,186);for(let c=0;c<148;c++){let l=s(),h=c%2?1:-1,u=4+l*146,f=(6+l**.68*49)*(.52+.53*s()),d=(.84-.41*l)*(.48+.7*s());for(let g=0;g<28;g++){let x=g/28,p=64+h*x*f,m=u+f*(.56*x-.21*x*x),M=Math.round(Math.min(255,300*d*(.49+.8*x+.37*s())));t.fillStyle="rgb("+M+","+M+","+M+")";let _=2+(1-x)*f*(.16+.27*s());t.beginPath(),t.moveTo(p,m+3),t.lineTo(p+h*(3+s()*4),m),t.lineTo(p+h*_*.45,m-_),t.fill()}}let o=new ki(e),r=wi([new Xn(2.6,1),new Xn(2.6,1).rotateY(Math.PI*.5)]),a=new rn({map:o,side:Ft,alphaTest:.22});return a.onBeforeCompile=c=>{c.uniforms.sunset=n.day,c.vertexShader=`varying float crownLight;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   crownLight=.8+uv.y*.38+uv.x*.19;`),c.fragmentShader=`uniform float sunset; varying float crownLight;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   diffuseColor.rgb*=mix(vec3(1.14,1.19,1.23),vec3(1.,.89,.78),sunset)*crownLight;`)},{geometry:r,material:a}}function b0(n,e,t,i){let s=new Bt,o=[],r=[],a,c=(A,b,w)=>{A.translate(...w);let S=new Float32Array(A.attributes.position.count*3),U=new Oe(b);for(let B=0;B<S.length;B+=3)U.toArray(S,B);return A.setAttribute("color",new ut(S,3)),A.deleteAttribute("uv"),A.index?A.toNonIndexed():A},l=(A,b,...w)=>o.push(c(A,b,w)),h=(A,b,w,S,...U)=>l(new bn(A,b,w),S,...U),u=(A,b,w,S,...U)=>l(new Fs(A,b,w,12),S,...U),f=13751242,d=3754072,g=11945266,x=158,p=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,{geometry:m,material:M}=E0(i),_=new St,y=new Oe;for(let[A,b]of n.entries()){let{x:w,z:S,w:U,d:B,values:H}=b,V=0;for(let Y=0;Y<H.length;Y++)H[Y]>H[V]&&(V=Y);let Q=w+U*(2*(V%(nt+1))/nt-1),K=S+B*(2*Math.floor(V/(nt+1))/nt-1),P=H[V];if(A%3===0){u(6.5,8.5,10,d,Q,P-3,K),u(6.6,6.6,.7,f,Q,P+2,K),u(4.6,5,3,6910330,Q,P+3.8,K),A===0?(a=new Ze(new Gr(6,2),new dn({color:f,flatShading:!0})),a.position.set(Q,P+10,K),s.add(a)):l(new Gr(6,2),f,Q,P+10,K);for(let Y=0;Y<6;Y++)u(.31,.31,2,Y%2?f:g,Q+7,P+2*Y,K-4);for(let Y=0;Y<2;Y++){let te=Q-11,ue=K+9*Y-4,re=e(te,ue);h(7,9,7,8684417,te,re-1,ue),h(7.6,.55,7.5,d,te,re+3.5,ue),h(5,.85,.4,d,te,re+2.5,ue+3.5)}r.push([Q+7,P+12,K-4])}else if(A%3===1){for(let Y=0;Y<6;Y++)u(2.58-.17*Y,2.75-.17*Y,3.2,Y%2?g:f,Q,P-1+Y*3.2,K);u(3,3,.6,d,Q,P+17,K),u(1.48,1.48,2,f,Q,P+18.2,K),u(.2,2,1,g,Q,P+19.7,K),r.push([Q,P+18,K+1.6])}b.shade=new Float32Array(H.length);let N=new Wn(m,M,2800),z=0;for(let Y=0;Y<3200&&z<2795;Y++){let te=w+(p()*2-1)*U,ue=S+(p()*2-1)*B,re=e(te,ue);if(!(re<7||re>174||t(te*.014,ue*.014)<-.12||Math.abs(te-Q)+Math.abs(ue-K)<37)&&!(Math.hypot(e(te+5,ue)-re,e(te,ue+5)-re)>2.65))for(let L=0;L<5;L++){let C=te+p()*16-8,oe=ue+p()*16-8,ee=2.2+p()*2.35,ge=ee*(2.5+p()*1.95),ze=Math.round((1+(C-w-2)/U)*nt/2),le=Math.round((1+(oe-S+4)/B)*nt/2);ze>=0&&le>=0&&ze<=nt&&le<=nt&&(b.shade[le*(nt+1)+ze]+=ee*.081),_.position.set(C,e(C,oe)+ge*.42,oe),_.rotation.set(0,p()*6,.08*p()),_.scale.set(ee,ge,ee),_.updateMatrix(),N.setMatrixAt(z,_.matrix),N.setColorAt(z++,y.setHex(L===0?5663819:3887424).multiplyScalar(.6+p()*.9))}}N.count=z,N.computeBoundingSphere(),s.add(N),N.userData.total=z,N.userData.center=[w,S,Math.max(U,B)]}let E=new Ze(wi(o),new Os({vertexColors:!0,flatShading:!0}));s.add(E);let T=new Wn(new us(.73,7,5),new rn({color:16732967}),r.length);return r.forEach((A,b)=>T.setMatrixAt(b,new je().makeTranslation(...A))),s.add(T),s.userData.update=(A,b,w,S)=>{let U=S?.hp===0;a.visible=!U,a.material.emissive.setRGB(S&&!U?.24+.19*Math.cos(4*w):0,0,0),T.userData.down!==U&&(T.userData.down=U,T.setMatrixAt(0,U?new je().makeScale(0,0,0):new je().makeTranslation(...r[0])),T.instanceMatrix.needsUpdate=!0),T.visible=w%1.8<.29;for(let B of s.children){if(!B.userData.center)continue;let[H,V,Q]=B.userData.center,K=Math.hypot(A.x-H,A.z-V)-Q,P=b<.64?1e3:1800;B.visible=K<P,B.count=Math.ceil(B.userData.total*Math.max(0,Math.min(1,(P-K)/550)))}},s}var ji=nt+1;function yM({x:n,z:e,w:t,d:i,values:s,shade:o}){let r=[],a=[],c=[];for(let h=0;h<=nt;h++)for(let u=0;u<=nt;u++){let f=u+h*ji,d=s[f];r.push(n+t*(2*u/nt-1),d,e+i*(2*h/nt-1)),u*h&&Math.max(d,s[f-1],s[f-ji],s[f-ji-1])>0&&a.push(f-ji-1,f-1,f,f-ji-1,f,f-ji);let g=0,x=-.5;for(let p of[1,3,6]){let m=(s[f+Math.min(p,nt-u)]+s[f-Math.min(p,u)]-2*d)/t,M=(s[f+Math.min(p,nt-h)*ji]+s[f-Math.min(p,h)*ji]-2*d)/i;g+=Math.max(0,(m+M)*nt/(8*p))}for(let p=1;p<=h;p+=p<8?1:3){let m=Math.round(u+.38*p*i/t);if(m>nt)break;x=Math.max(x,(s[m+(h-p)*ji]-d)*nt/(2.14*i*p))}c.push(Math.exp(-.53*g-.56*Math.min(1.8,o[f])),x)}let l=new mt;return l.setAttribute("position",new ct(r,3)),l.setAttribute("exposure",new ct(c,2)),l.setIndex(a),l.computeVertexNormals(),l.computeBoundingSphere(),l}function R0(n){let e=new Bt,t=new Os;t.onBeforeCompile=s=>{s.uniforms.jet=n.plane,s.uniforms.bearing=n.heading,s.uniforms.rock=n.field,s.uniforms.tide=n.clock,s.uniforms.detailLevel=n.budget,s.uniforms.sunset=n.day,s.vertexShader=`attribute vec2 exposure;varying vec2 horizon;varying vec3 landPos;varying vec3 faceN;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   faceN=normal;landPos=position;horizon=exposure;`),s.fragmentShader=`uniform vec3 jet;uniform float bearing;uniform sampler2D rock;uniform float tide,detailLevel,sunset;
   varying vec2 horizon;varying vec3 landPos;varying vec3 faceN;
   `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float y=landPos.y;
   vec2 uv=landPos.xz+vec2(.13,-.16)*y;
   vec4 broad=texture2D(rock,uv*.00092)-.5;
   vec4 grain=texture2D(rock,vec2(uv.x+.71*uv.y,uv.y-.71*uv.x)*.0053)-.5;
   vec4 grit=texture2D(rock,uv*.019)-.5;
   if(detailLevel>.64){
    vec2 cliff=vec2(landPos.x+.52*landPos.z,y+.14*landPos.z);
    vec4 cut=texture2D(rock,cliff*vec2(.004,.009))-.5;
    grain=mix(grain,cut,.7*smoothstep(.1,.38,1.-faceN.y));
   }
   float bands=sin(y*.35+.12*uv.y+grain.z*11.+broad.w*15.);
   float ridge=.42*broad.z+.68*grain.w+.45*grit.x;
   float slope=1.-normalize(faceN).y+.32*ridge;
   float rockMask=smoothstep(.072,.24,slope+.021*bands+.052*smoothstep(100.,270.,y));
   float canopy=smoothstep(2.5,14.,y+ridge*13.)*(1.-rockMask);
   vec3 grass=mix(vec3(.043,.075,.052),vec3(.21,.215,.083),clamp(.47+1.8*broad.w+grain.y,0.,1.));
   vec3 stone=mix(vec3(.081,.084,.087),vec3(.34,.29,.217),clamp(.5+1.8*grain.z+.084*bands+.6*grit.w,0.,1.));
   vec3 albedo=mix(stone,grass,canopy);
   float shade=1.-smoothstep(.09,.29,horizon.y+.064*sunset);
   float erosion=clamp(.94+ridge*1.12+grain.x*.72+grit.g*.55,.36,1.62);
   albedo*=mix(.47,1.,horizon.x)*mix(.66,1.15,shade)*erosion;
   albedo+=vec3(.096,.057,.024)*shade*sunset*(.6+broad.z);
   float wash=.54+.27*sin(1.9*tide+.08*uv.x+.12*uv.y+grain.z*6.)+grit.z*.36;
   vec3 sand=mix(vec3(.124,.112,.079),vec3(.49,.389,.237),smoothstep(.6,2.6,y))*erosion;
   albedo=mix(sand,albedo,smoothstep(1.4,6.2,y+grain.z*5.+rockMask*3.));
   albedo+=vec3(.52,.68,.67)*(1.-smoothstep(.06,.59,abs(y-wash)))*(.7+grain.y);
   float agl=jet.y-y;
   if(agl>0.&&agl<125.){
    vec2 delta=(landPos.xz-jet.xz)*vec2(1.,-1.)+vec2(.42,.99)*agl;
    float c=cos(bearing),s=sin(bearing);
    vec2 p=mat2(c,s,-s,c)*delta/15.;
    float a=abs(p.x),blur=.04+.002*agl;
    float hull=max(a-1.,max(p.y-.46+.77*a,-p.y-.21-.06*cos(a*14.)));
    albedo*=1.-.46*(1.-smoothstep(-blur,blur,hull))*(1.-smoothstep(40.,125.,agl))*shade;
   }
   diffuseColor.rgb=albedo;
   if(y<0.)discard;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
    vec2 pits=grain.xy*.32+grit.xy*.17;
    if(detailLevel>.64)pits+=.14*(texture2D(rock,uv*.051).xy-.5);
    normal=normalize(normal+mat3(viewMatrix)*vec3(pits.x,.0,pits.y)*(.65+rockMask));
   `)};let i=b0(Ai,Yt,ts,n);for(let s of Ai)e.add(new Ze(yM(s),t)),delete s.shade;return e.add(i),e.userData.update=i.userData.update,e}var C0="ninth.strait.v1";function I0(n){let e={gain:66,camera:65,assist:25};try{let s=JSON.parse(localStorage.getItem(C0));for(let o in e)Number.isFinite(s?.[o])&&s[o]>=(o==="assist"?0:20)&&s[o]<=(o==="assist"?100:110)&&(e[o]=Number(s[o]))}catch{}n("#assist").oninput=s=>{e.assist=Number(s.target.value),i(),t()};function t(){try{localStorage.setItem(C0,JSON.stringify(e))}catch{n("#saved").textContent="\u4EC5\u672C\u6B21\u6709\u6548"}}function i(){n("#assistValue").textContent=e.assist?e.assist+"%":"\u5173\u95ED",n("#assist").value=e.assist;for(let s of["gain","camera"])n("#v"+s).value=n("#"+s).value=e[s]}for(let[s,o]of[["gain","\u9F20\u6807\u7075\u654F\u5EA6"],["camera","\u955C\u5934\u8DDF\u968F"]]){let r=document.createElement("label");r.innerHTML=o+'<output id="v'+s+'"></output><input id="'+s+'" type="range" min="20" max="110">',n("#fields").append(r),n("#"+s).oninput=a=>{e[s]=+a.target.value,i(),t()}}return n("#restore").onclick=()=>{Object.assign(e,{gain:66,camera:65}),i(),t()},i(),{tuning:e}}var Nl=new F,zl=180/Math.PI,P0=n=>String(Math.round(n)).padStart(3,"0"),xt="#79f2f2",Ot="#ff8269",Ve="#ffdb8c",Xt="#a1ffcf",Vt="#eefbf6";function L0(n){let e=n.getContext("2d");return(t,i,s,o,r,a,c=l=>l)=>{let l=n.clientWidth,h=n.clientHeight,u=Math.min(1.6,devicePixelRatio);if((n.width!==Math.round(l*u)||n.height!==Math.round(h*u))&&(n.width=Math.round(l*u),n.height=Math.round(h*u)),e.setTransform(u,0,0,u,0,0),e.clearRect(0,0,l,h),r.reel){Fm(e,l,h,r,t,i);return}if(o)return;let f=l<670,d=l/2;e.shadowColor="#021713be",e.shadowOffsetY=1,e.shadowBlur=0,e.lineWidth=1.3;let g=(P,N,z,Y,te=Xt)=>{e.strokeStyle=te,e.beginPath(),e.moveTo(P,N),e.lineTo(z,Y),e.stroke()},x=(P,N,z,Y=12,te=Xt,ue="center")=>{e.fillStyle=te,e.font="600 "+Y+"px ui-monospace,Menlo,monospace",e.textAlign=ue,t.cloud>.06&&(e.save(),e.strokeStyle="rgba(5,29,41,"+Math.min(.65,t.cloud*1.2)+")",e.lineWidth=2.6,e.lineJoin="round",e.strokeText(c(P),N,z),e.restore()),e.fillText(z===22&&typeof P=="string"&&P.length===1?P:c(P),N,z)},p=(P,N,z,Y=Xt)=>{e.beginPath(),e.strokeStyle=Y,e.arc(P,N,z,0,Math.PI*2),e.stroke()};if(a?.course!=null){let P=a.main?a.kind==="splash"?"\u649E\u6D77":"\u649E\u5730":"\u89E3\u4F53\u8FFD\u8E2A";x("\u6218\u635F\u89C2\u5BDF\u3000 /\u3000"+P,d,32,15,xt);let N=a.main?Math.hypot(a.horizontal,a.vertical):Math.hypot(a.dx,a.dy,a.dz);x((a.main?"\u649E\u51FB\u901F\u5EA6 ":"\u6B8B\u9AB8\u901F\u5EA6 ")+Math.round(N*3.6)+" km/h\u3000\u3000\u677E\u5F00 Y \u8FD4\u56DE\u9A7E\u9A76",d,h-24,13,Vt);return}if(a){let P=["\u5931\u5B88","\u53D7\u635F","\u5B8C\u597D"][a.hp];if(a.kind==="ally"){x("\u50DA\u673A\u89C6\u89D2\u3000 /\u3000"+(a.rescued?"\u63F4\u673A":a.side<0?"\u4E8C\u53F7\u673A":"\u4E09\u53F7\u673A")+"\u3000"+(r.task?r.task.defend?"\u63A9\u62A4":"\u5939\u51FB":"\u5F52\u961F"),d,32,16,xt);let N=r.bots.find(z=>z.hp&&!z.lost&&(r.task?z.id===r.task.enemy:z.assist>r.time));if(N){let z=Nl.set(N.x,N.y,N.z).applyMatrix4(i.matrixWorldInverse);if(z.z<0){z.applyMatrix4(i.projectionMatrix);let Y=d*(1+z.x),te=h*(1-z.y)*.5;p(Y,te,15,Ot),x(Math.round(Tt(a,N))+" m",Y,te+32,12,Vt)}}}else x("\u8230\u961F\u89C2\u5BDF\u3000 /\u3000"+a.name+"\u53F7\u3000"+P,d,32,16,a.hp===2?Xt:Ve);x("\u6D77\u62D4 "+Math.round(t.y)+" m\u3000\u3000\u677E\u5F00 U \u8FD4\u56DE\u9A7E\u9A76",d,h-22,14,Vt),r.until>r.time&&x(r.notice,d,h-65,16,Ve);return}let m=(t.h*zl+360)%360,M=Math.min(5,l/110);for(let P=Math.floor(m/5)*5-35;P<=m+35;P+=5){let N=d+M*(P-m),z=(P+360)%360;Math.abs(N-d)<25||(g(N,29,N,P%15?33:38),P%15||x({0:"N",90:"E",180:"S",270:"W"}[z]||P0(z),N,22,11))}x(P0(Math.round(m)%360)+"\xB0",d,26,16);let _=(P,N,z,Y,te)=>{let ue=h*.46;x(Y,P,ue-25,11,Xt,te),x(N,P,ue,f?17:23,Xt,te),x(z,P,ue+18,11,Xt,te);let re=te==="left"?1:-1;if(!f)for(let L=-7;L<=7;L++)g(P+re*70,ue+L*9,P+re*(70+(L%3?5:12)),ue+L*9,L?"#aeffdcab":Xt)};_(l*.035,Math.round(t.v*3.6),"KM/H","\u7A7A\u901F","left"),_(l*.965,Math.round(t.y),"M","\u6D77\u62D4","right");let y=h-30;x("\u63A8\u529B "+Math.round(t.throttle*100)+"%",22,y-23,12,t.boost>.2?Ve:Xt,"left");for(let P=0;P<16;P++)e.fillStyle=P/16<t.throttle?Xt:"#bfffe53d",e.fillRect(22+P*7,y-12,5,8);if(t.boost>.15&&x("\u52A0\u529B",146,y-6,12,Ve,"left"),!f){let P=["\u7F16\u961F\u5207\u5165","\u622A\u51FB\u654C\u7FA4","\u6446\u8131\u8FFD\u5175","\u7A7F\u8D8A\u9632\u7A7A\u533A","\u62E6\u622A\u8F70\u70B8\u673A","\u76F8\u4F4D\u89C6\u754C","\u6307\u6325\u8230\u63A5\u8FD1","\u6467\u6BC1\u6307\u6325\u8230"],N=["\u5BF9\u9F50\u9752\u5708 \xB7 \u5DE6\u952E\u70B9\u5C04","5 \u79D2\u5185\u518D\u51FB\u843D\u53EF\u8FDE\u51FB","C \u5E72\u6270 / \u7A7A\u683C\u6025\u95EA","\u6309\u4F4F B \u63A0\u6D77\u907F\u5F00\u70AE\u706B","\u5DF2\u62E6\u622A "+r.support+" / 3","\u6309 T \u8D2F\u7A7F\u524D\u65B9\u76EE\u6807","\u62A4\u76FE\u5373\u5C06\u6D88\u5931","R \u6807\u8BB0\u6307\u6325\u8230 \xB7 \u96C6\u4E2D\u653B\u51FB"];if(x(r.endless?"\u65E0\u5C3D\u524D\u7EBF\u3000/\u3000\u7B2C "+r.endless.leg+" \u6CE2":r.zone?"\u8FDC\u6F6E\u53F7\u3000/\u3000\u822A\u6BCD\u4E89\u593A":r.rival?r.rival.name+"\u3000/\u3000"+r.rival.title:r.duel?"\u8FFD\u51FB\u4E0E\u53CD\u6740  /  90 s":"0"+(r.op+1)+"   "+pn[r.op].title+"  /  "+(r.op===2?r.success?"\u6D77\u5CE1\u7A81\u7834":P[r.phase]:pn[r.op].type),26,34,16,Vt,"left"),x(r.zone?s.latch?"\u81EA\u52A8\u5F52\u961F \xB7 \u8F6C\u5411\u6216\u4FEF\u4EF0\u63A5\u7BA1":s.orbiting?r.zone.present?"\u5DE1\u903B\u4E0D\u8BA1\u5360\u70B9 \xB7 \u677E B \u53C2\u6218":"\u8FD4\u822A\u4E2D \xB7 \u4FDD\u6301 B \u8FDB\u5165\u5DE1\u903B":s.override?"\u624B\u52A8\u9A7E\u9A76 \xB7 \u677E\u5F00\u518D\u6309 B \u5DE1\u903B":r.zone.present?"\u6309\u4F4F B \u7ED5\u8230\u5DE1\u903B":"\u6309\u4F4F B \u8FD4\u56DE\u5E76\u5DE1\u903B":r.rival?r.rival.hint:r.duel?r.time<9?"Tab \u76EF\u654C \xB7 \u54AC\u4F4F\u673A\u5C3E\u81F3\u91D1\u5708\u518D\u70B9\u5C04":r.hunter?"\u51CF\u901F\u8BA9\u8FFD\u5175\u51B2\u5230\u524D\u65B9\uFF0C\u8F6C\u5411\u53CD\u6740":"Tab \u76EF\u654C\u6216\u89E3\u9664 \xB7 R \u6362\u76EE\u6807":r.op===1?"\u6309\u4F4F B \u5F52\u961F \xB7 \u7B2C "+r.waves+" / 3 \u6279":r.op===0?r.time<10?"\u51FB\u843D 1 \u5206 \xB7 \u54AC\u5C3E\u6216\u53CD\u6740\u989D\u5916 2 \u5206":"\u5B88\u4F4F\u654C\u673A\u540E\u65B9\u7EA6\u4E00\u79D2":r.success?"\u626B\u6E05\u6B8B\u654C":N[r.phase],26,56,12,Ve,"left"),r.zone&&!r.incoming&&!r.respawn&&r.time<14&&x(r.time<6?"Alt \u6218\u672F\u6307\u6325  /  \u589E\u63F4\u4E0E\u5F52\u961F":"\u6309\u4F4F\u53F3\u952E\u4E13\u6CE8  \xB7  \u8F7B\u70B9\u53D1\u5C04",26,123,12,xt,"left"),r.mode&&!r.zone){let z=Pu(r);x(Kn[r.mode].name+" \xB7 "+z.text,l-26,101,12,z.done?Xt:Ve,"right"),r.mode===2?x("\u98CE\u5411 "+(r.side===1?"\u5411\u897F":"\u5411\u4E1C")+"  \u4FA7\u6ED1 "+Math.abs(t.slip).toFixed(1)+" m/s",26,122,12,xt,"left"):x(t.cloud>.55?"\u6D53\u4E91\u906E\u853D":t.y<122?"\u4E91\u5E95\u4E0B\u65B9":r.op===0?"\u6309\u4F4F B \u964D\u81F3 122 m \u4EE5\u4E0B":"\u4E91\u5E95 122 m",26,122,12,xt,"left")}if(x(r.zone?"\u53C2\u4E0E\u593A\u53D6 "+r.zone.captures+"\u3000\u9A7B\u5B88 "+Math.floor(r.zone.held)+" s":r.rival?"\u654C\u673A\u8010\u4E45  "+Math.ceil(r.bots[0].hp*100/r.bots[0].max)+"%":r.duel?"\u54AC\u5C3E "+r.tails+" / 2   \u53CD\u6740 "+r.counters+" / 1":fa(r),l-26,34,13,xt,"right"),x((r.endless?"\u7EAA\u5F55 "+Math.max(r.endless.best,Math.floor(r.score)):r.zone?"\u53CB\u519B\u51FB\u843D "+r.alliedKills:"\u6551\u63F4 "+r.saved)+"   \u8FDE\u51FB \xD7"+r.streak,l-26,56,12,Vt,"right"),r.core?.hp){let z=function(){e.fillStyle="#151f27",e.fillRect(d-110,72,220,5),e.fillStyle=Ot,e.fillRect(d-110,72,220*r.core.hp/r.core.max,5)};x("\u6D6E\u7A7A\u6307\u6325\u8230   "+Math.ceil(r.core.hp*100/r.core.max)+"%",d,64,13,Ve),z()}r.op===1?x("\u8BF1\u504F "+r.diverted+"\u3000\u6309\u4F4F U \u89C2\u5BDF",l-26,78,12,xt,"right"):r.duel||x("\u54AC\u5C3E "+r.tails+"  \u53CD\u6740 "+r.counters,l-26,78,12,Ve,"right"),x("\u8F7D\u8377 "+t.load.toFixed(1)+" G"+(t.cloud>.08?"  \u4E91\u4E2D":t.sea>.4?"  \u63A0\u6D77":""),26,78,12,t.load>2?Ve:Xt,"left"),x("\u4FEF\u4EF0 "+(t.pitch>=0?"+":"")+Math.round(t.pitch*zl)+"\xB0    \u4FA7\u503E "+Math.round(t.roll*zl)+"\xB0",d,h-17,12)}let E=r.bots.find(P=>P.distress&&P.hp);if(E&&!r.respawn){let P=r.bots.find(N=>N.id===E.pair&&N.hp);if(P){let N=Xe(Math.atan2(P.x-t.x,t.z-P.z)-t.h)*zl,z=Te(M*N,-l*.16,l*.16),Y=d+z;g(Y-4,39,Y,44,Ve),g(Y,44,Y+4,39,Ve),f||x("\u6C42\u63F4  "+(N<-4?"\u25C0 \u5DE6\u4FA7":N>4?"\u53F3\u4FA7 \u25B6":"\u6B63\u524D")+"  "+Math.round(Tt(P,t))+" m",26,101,13,Ve,"left")}}let T=r.lead?Math.max(55,Tt(t,r.lead)):750,A=d,b=h*.42;{let P=Nl.set(Math.sin(t.h)*Math.cos(t.pitch),Math.sin(t.pitch),-Math.cos(t.h)*Math.cos(t.pitch)).multiplyScalar(T).add(t).project(i),N=d*(P.x+1),z=h*.5*(1-P.y);A=N,b=z,p(N,z,5),g(N-20,z,N-5,z),g(N+5,z,N+20,z),g(N,z-5,N,z-11)}if(s?.h!=null){let P=Nl.set(Math.sin(s.h)*Math.cos(s.p),Math.sin(s.p),-Math.cos(s.h)*Math.cos(s.p)).multiplyScalar(T).add(t).project(i),N=Te(d*(P.x+1),24,l-24),z=Te(h*(1-P.y)/2,48,h-48);Math.hypot(N-A,z-b)>10&&(g(A,b,N,z,"#c6fff77a"),p(N,z,8,Vt))}if(s.zoom>.05&&!r.respawn){e.save(),e.globalAlpha=s.zoom;let P=Math.min(l,h)*.136;for(let N of[-1,1])for(let z of[-1,1]){let Y=A+N*P,te=b+z*P*.7;g(Y,te,Y-16*N,te,"#9efee5aa"),g(Y,te,Y,te-10*z,"#9efee5aa")}if(!r.incoming&&!r.hunter){let N=h*.89;e.fillStyle="#061823bb",e.fillRect(d-106,N-17,212,26),x("\u4E13\u6CE8\u7784\u51C6\u3000/\u3000"+(s.assist?"\u8F85\u52A9 "+s.assist+"%":"\u8F85\u52A9\u5173\u95ED"),d,N,13,xt)}e.restore()}let w=f?43:Math.max(59,Math.min(100,Math.round(h*.117))),S=l-w-30,U=h-w-41,B=r.zone?2e3:r.task?1200:2200;if(Ta(e,r,t,S,U,w,B),r.zone){let P=r.endless?.order;if(P&&!r.respawn){let ze=f?14:l-220,le=f?144:94,Ue=r.mark?.id===P.id,O=P.hunt?Ot:Ve;e.fillStyle="#031923cc",e.fillRect(ze,le,198,51),e.fillStyle=O,e.fillRect(ze,le,3,51),x(P.name+"  /  "+(P.hunt?"\u738B\u724C\u8FFD\u51FB":r.zone.link?"\u5360\u70B9\u5175\u529B +1":"\u4F4E\u7A7A\u6307\u6325"),ze+12,le+19,13,O,"left"),x(Math.ceil(P.until-r.time)+"s",ze+185,le+19,12,Vt,"right"),x(Ue?"3  \u89E3\u9664\u8FFD\u8E2A":"3  \u6807\u8BB0\u76EE\u6807",ze+12,le+39,12,Vt,"left"),x(P.hunt?"+750":"+550",ze+185,le+39,12,Ve,"right")}else r.time<r.endless?.messageUntil&&!r.respawn&&x(r.endless.message,d,h*.24,14,Ve);r.endless&&r.time<r.endless.until&&!r.incoming&&!r.respawn&&x(r.endless.toast,d,h*.21,15,Ve);let N=r.zone,z=Cn(t,N),Y=Xe(Math.atan2(N.x-t.x,t.z-N.z)-t.h),te=N.owner>0?xt:N.owner<0?Ot:Ve,ue=N.away+ +!!N.link,re=N.home===ue?N.home?"\u76F8\u6301":"\u65E0\u4EBA\u9A7B\u5B88":N.home>ue?N.owner>0?"\u6211\u65B9\u63A7\u5236":"\u6B63\u5728\u593A\u53D6":N.owner<0?"\u654C\u519B\u63A7\u5236":"\u654C\u519B\u593A\u53D6",L=f?93:72;e.fillStyle="#061921c9",e.fillRect(d-134,L-23,268,52),x(Math.floor(N.blue+1e-6).toString().padStart(2,"0"),d-103,L,21,xt),x(Math.floor(N.red+1e-6).toString().padStart(2,"0"),d+103,L,21,Ot),x(N.home+" \u67B6  "+re+"  "+N.away+(N.link?"+1":" \u67B6"),d,L-4,11,te),e.fillStyle="#65747a",e.fillRect(d-74,L+3,148,4),e.fillStyle=N.meter>=0?xt:Ot,e.fillRect(d,L+3,-74*N.meter,4),g(d,L,d,L+9,Vt);let C=t.y>N.ceiling?"\u964D\u81F3 600 m \u4EE5\u4E0B":N.present?N.patrol?"\u5DE1\u903B\u4E2D  \xB7  \u4E0D\u8BA1\u4E2A\u4EBA\u5360\u70B9":r.endless?"\u63A7\u5236\u6EE1 60 \u79D2  \xB7  \u4E0B\u4E00\u6CE2":"\u6B63\u5728\u53C2\u6218  \xB7  \u5148\u5F97 60 \u5206":(Math.abs(Y)<.25?"\u6B63\u524D\u65B9":Y<0?"\u25C0 \u5DE6\u8F6C":"\u53F3\u8F6C \u25B6")+"  \u8DDD\u8FB9\u754C "+Math.max(0,Math.round(z-N.radius))+" m";x(C,d,L+22,11,N.present?Xt:Ve),e.save(),e.beginPath(),e.arc(S,U,w,0,Math.PI*2),e.clip();let oe=(w-4)/B,ee=S+Math.sin(Y)*z*oe,ge=U-Math.cos(Y)*z*oe;e.setLineDash([5,3]),p(ee,ge,N.radius*oe,te),e.setLineDash([]),e.fillStyle=te,e.fillRect(ee-2,ge-5,4,10),e.restore()}if(r.task){let P=r.task,N=r.bots.find(te=>te.id===P.wing),z=r.bots.find(te=>te.id===P.enemy),Y=P.obscured?"\u4E22\u5931\u4FE1\u53F7":P.shots?"\u6B63\u5728\u538B\u5236":P.defend?"\u56DE\u9632":"\u5939\u51FB";if(x(P.name+" \xB7 "+Y,l-20,U-w-34,12,xt,"right"),x(r.op===1?"\u6309 1 \u53EC\u56DE":"\u6309\u4F4F U \u770B\u50DA\u673A",l-20,U-w-15,11,Vt,"right"),N&&z&&!z.lost&&!P.obscured){let te=oe=>{let ee=Xe(Math.atan2(oe.x-t.x,t.z-oe.z)-t.h),ge=Math.min(1,Tt(t,oe)/B)*(w-4);return[S+Math.sin(ee)*ge,U-Math.cos(ee)*ge]},[ue,re]=te(N),[L,C]=te(z);e.setLineDash([3,3]),g(ue,re,L,C,xt),e.setLineDash([]),p(ue,re,6,xt),p(L,C,7,Ot)}}let H=P=>{let N=Nl.set(P.x,P.y,P.z).applyMatrix4(i.matrixWorldInverse);return N.z>=-3||(N.applyMatrix4(i.projectionMatrix),Math.abs(N.x)>1||Math.abs(N.y)>1)?null:[d*(1+N.x),h*.5*(1-N.y)]},V=(P,N,z,Y)=>{e.fillStyle="#081c26ac",e.fillRect(P,N,104,6),e.fillStyle=Y,e.fillRect(P,N,104*Te(z,0,1),6)},Q=t.hp/Dt[t.type].hp;if(Q<.34||r.flash){let P=e.createRadialGradient(d,h*.5,h*.23,d,h*.5,Math.hypot(d,h/2));P.addColorStop(0,"#ff302000"),P.addColorStop(1,"rgba(240,35,10,"+Math.min(.9,r.flash*1.8+(Q<.34?.31+.14*Math.sin(r.time*8):0))+")"),e.fillStyle=P,e.fillRect(0,0,l,h)}if(x(Dt[t.type].name+"  "+Math.ceil(Q*100)+"%",22,h-110,12,Q<.34?Ot:Xt,"left"),V(22,h-103,Q,Q<.34?Ot:Xt),x(r.hot?"\u673A\u70AE\u8FC7\u70ED":"\u70AE\u7BA1\u6E29\u5EA6",22,h-80,11,r.hot?Ot:Vt,"left"),V(22,h-74,r.heat,r.hot?Ot:Ve),r.zone){let P=r.zone,N=H({x:P.x,y:60,z:P.z}),z=P.site,Y=Xe(Math.atan2(z.x-t.x,t.z-z.z)-t.h),te=Tt(t,z),ue=H(z),re=z.hp?z.lock>=1?Ve:z.selected?xt:Ot:Xt,L=Math.min(1,Cn(t,z)/B)*(w-5);z.hp&&(e.fillStyle=re,e.fillRect(S+Math.sin(Y)*L-3,U-Math.cos(Y)*L-3,6,6));let C=(oe,ee,ge,ze)=>{let le=oe.length*12+16;e.fillStyle="#031520d9",e.fillRect(ee-le/2,ge-14,le,20),x(oe,ee,ge,12,ze)};if(!r.respawn){let oe=r.missiles.some(ee=>ee.target===z);if(x(z.hp?oe?"\u5BF9\u5730\u5F39\u98DE\u884C\u4E2D":z.selected?"\u5BF9\u5730\u6A21\u5F0F \xB7 2 \u8FD4\u56DE\u7A7A\u6218":P.owner===1?"\u8230\u9632\u538B\u5236\u4E2D":z.scan?"\u654C\u65B9\u6B63\u5728\u5F15\u5BFC":"2 \u6253\u51FB\u96F7\u8FBE \xB7 \u53EF\u9009":"\u96F7\u8FBE\u5DF2\u6BC1 \xB7 \u8230\u9632\u65AD\u8054",26,99,12,re,"left"),z.scan>0){let ee=Math.ceil((1-z.scan)*30)/10;C("\u8230\u9632 "+ee.toFixed(1)+" s \xB7 \u964D\u81F3 90 m",127,124,Ot),e.fillStyle=Ot,e.fillRect(26,133,202*z.scan,2)}if(z.hp&&ue&&ue[1]>110&&ue[1]<h-50&&te<2100){let[ee,ge]=ue,ze=z.selected?18:10;for(let le of[-1,1])g(ee-ze,ge,ee,ge+ze*le,re),g(ee+ze,ge,ee,ge+ze*le,re);if(z.selected){let le=Te(ee,93,l-93);C("\u96F7\u8FBE\u7AD9  "+Math.round(te)+" m",le,ge-29,re),C(z.reason||(z.lock<1?"\u9501\u5B9A "+Math.floor(z.lock*100)+"%":r.missile?"\u5BFC\u5F39\u88C5\u586B":"\u53F3\u952E\u53D1\u5C04"),le,ge+38,re),e.fillStyle=re,e.fillRect(ee-23,ge+23,46*z.hp/z.max,2)}else r.time<6&&!oe&&x("\u96F7\u8FBE 2",ee,ge-16,11,Ve);if(oe){let le=r.missiles.find(O=>O.target===z),Ue=H(le);Ue&&(e.setLineDash([3,6]),g(Ue[0],Ue[1],ee,ge,"#ffdd9585"),e.setLineDash([]))}}else z.hp&&z.selected&&C((Y<0?"\u25C0 \u5DE6\u8F6C":"\u53F3\u8F6C \u25B6")+" \u96F7\u8FBE "+Math.round(te)+" m",Y<0?91:l-91,h*.38,re)}if(N&&N[1]>122&&Cn(t,P)<1750){let[oe,ee]=N,ge=P.owner<0?Ot:P.owner>0?xt:Ve;g(oe-9,ee,oe,ee+7,ge),g(oe,ee+7,oe+9,ee,ge),x("CV-08",oe,ee+22,11,ge)}}if(r.op===1){let P=ua(r);for(let z of r.ships){let Y=H({...z,y:42});if(z.hp){let te=Xe(Math.atan2(z.x-t.x,t.z-z.z)-t.h),ue=Math.min(1,Tt(t,z)/B)*(w-5),re=S+Math.sin(te)*ue,L=U-Math.cos(te)*ue;e.strokeStyle=xt,e.strokeRect(re-4,L-4,8,8)}if(Y&&z.hp&&Tt(t,z)<2250){let ue=P?.ship===z?Ve:z.hp===1?Ot:xt,[re,L]=Y;x(z.name+"  "+(z.hp===2?"\u25C6\u25C6":"\u25C6\u25C7"),re,L+23,12,ue),g(re-7,L,re,L+6,ue),g(re,L+6,re+7,L,ue)}}let N=r.bots.filter(z=>z.hp&&z.dest&&!z.bombed);for(let z of r.payloads){let Y=H(z);if(!Y)continue;let[te,ue]=Y,re=z.decoy?xt:Ot;p(te,ue,6,re),g(te-10,ue,te-5,ue,re),g(te+5,ue,te+10,ue,re),z.decoy&&x("\u8BF1\u504F",te,ue-13,11,xt)}if(P){let z=P.ship,Y=Math.round(Math.hypot(z.x-t.x,z.z-t.z)),te=da(P,t)||(r.flare?"\u5E72\u6270\u51B7\u5374 "+r.flare.toFixed(1)+" s":"\u6309 C \u8BF1\u504F\u4E00\u679A"),ue=f?83:Math.min(157,h*.265),re=f?d:155;e.fillStyle="#08131ee0",e.fillRect(re-132,ue-20,264,46),x(z.name+"\u53F7  "+Y+" m   /   \u547D\u4E2D\u5012\u8BA1\u65F6 "+P.left.toFixed(1)+" s",re,ue-3,13,Ve),x(te,re,ue+16,14,te.startsWith("\u6309")?Xt:Vt)}else!N.length&&r.waves<3&&x("\u4E0B\u4E00\u6279  "+Math.ceil(r.waves*18-r.time)+" s   /   \u822A\u5411 000\xB0",d,71,13,xt);!P&&N.length&&x(r.ships[N[0].dest-40].name+"\u53F7   /   \u8DDD\u6295\u5F39 "+Math.ceil(Math.min(...N.map(z=>z.eta)))+" s",d,71,14,Ve)}if(r.thermal&&t.hp){e.save(),e.shadowOffsetY=0,e.globalCompositeOperation="lighter",e.shadowBlur=0;let P=H(t);if(P)for(let N of r.effects){if(N.kind!=="beam")continue;let z=H(N);if(!z)continue;let[Y,te]=z;e.globalAlpha=N.life/N.max;let ue=P[0]+Math.sign(Y-P[0])*l*.046;for(let[L,C]of[[16,"#12688861"],[6,"#32b5fa99"],[2,"#eaffff"]])e.lineWidth=L,g(ue,P[1]-6,Y,te,C);let re=e.createRadialGradient(Y,te,1,Y,te,48);re.addColorStop(0,"#fffedc"),re.addColorStop(.18,"#64dbff"),re.addColorStop(1,"#2784d400"),e.fillStyle=re,e.fillRect(Y-48,te-48,96,96)}e.restore()}for(let P of r.bots){if(!P.hp||P===r.mark&&r.faded||P.id===r.task?.enemy&&P.lost)continue;let N=Tt(t,P),z=Xe(Math.atan2(P.x-t.x,t.z-P.z)-t.h),Y=P.team?Ot:xt,te=r.endless?.order?.id===P.id;if(P.lost&&!r.thermal)continue;let ue=H(P);if(!ue)continue;let[re,L]=ue,C=r.target===P&&N<1850,oe=Te(13*h/N,6,31)+(C?7:0);if(te&&!C){let ee=oe+6;g(re-ee,L,re,L-ee,Ve),g(re,L-ee,re+ee,L,Ve),g(re+ee,L,re,L+ee,Ve),g(re,L+ee,re-ee,L,Ve),x(r.endless.order.name,re,L-ee-6,12,Ve)}if(P.id===r.task?.wing&&x(r.task.name,re,L+18,12,xt),P.assist>r.time&&!C&&x("\u534F\u540C "+(P.assist-r.time).toFixed(1),re,L-16,11,xt),P.distress&&(e.fillStyle="#051e28",e.fillRect(re-17,L+13,34,4),e.fillStyle=P.hp>32?xt:Ve,e.fillRect(re-17,L+13,34*P.hp/P.max,4)),!C&&P.prey!=null&&r.bots.some(ee=>ee.id===P.prey&&ee.hp)){let ee=oe+(C?10:7);g(re-ee,L,re,L-ee,Ve),g(re,L-ee,re+ee,L,Ve),g(re+ee,L,re,L+ee,Ve),g(re,L+ee,re-ee,L,Ve),C||x("\u6551\u63F4",re,L-ee-10,11,Ve)}if(P.kind==="core"&&!C&&x("\u6307\u6325\u8230 \xB7 R \u6807\u8BB0",re,L-30,14,Ve),r.thermal&&P.team){let ee=e.createRadialGradient(re,L,0,re,L,oe*1.8);ee.addColorStop(0,"#fffbd8"),ee.addColorStop(.35,"#ffad30cc"),ee.addColorStop(1,"#fc283000"),e.fillStyle=ee,e.fillRect(re-oe*2,L-oe*2,oe*4,oe*4)}if(P.kind==="heavy"&&!C&&x(P.dest?P.bombed?"\u5DF2\u6295\u5F39":"\u6295\u5F39 "+Math.ceil(P.eta)+" s":"\u8F70\u70B8\u673A",re,L+oe+26,11,Ve),C){let ee=P===r.mark,ge=r.lock>=1,ze=r.tail>=1,le=ge?Ve:ee?xt:Ot,Ue=P.kind==="core"?63:P.kind==="heavy"?29:16,O=Te(Ue*h/Math.max(1,N),21,72)+6*(1-r.lock),J=O*(.59+.28*Math.abs(Math.sin(P.roll||0)))+3,D=Te(O*.32,8,15);e.save(),e.lineWidth=2,e.lineJoin="round";for(let k of[-1,1])for(let G of[-1,1]){let Z=re+k*O,W=L+G*J;e.beginPath(),e.moveTo(Z-k*D,W),e.lineTo(Z-k*3,W),e.lineTo(Z,W-G*3),e.lineTo(Z,W-G*D),e.strokeStyle="#06121a96",e.lineWidth=4,e.stroke(),e.strokeStyle=le,e.lineWidth=1.8,e.stroke()}let de=Te(re,80,l-80),he=L-J-11,ye=L+J+9,fe=P.dest&&!P.bombed?"\u6295\u5F39 "+Math.ceil(P.eta)+" s":P.assist>r.time?"\u534F\u540C":P.state==="\u622A\u51FB\u53CB\u519B"?"\u6551\u63F4":P.revenge>r.time?"\u53CD\u6740\u673A\u4F1A":P.call||Tm[P.rank||P.kind]||"\u76EE\u6807",Ee=(ee?"\u25C6 ":"")+(te?r.endless.order.name:fe)+"  "+Math.round(N)+" m",we=r.missile?"\u88C5\u586B "+r.missile.toFixed(1):ge?"\u9501\u5B9A  \u8F7B\u70B9\u53F3\u952E":r.lock?"\u9501\u5B9A "+Math.floor(r.lock*100)+"%":"\u5F85\u9501\u5B9A",I=(k,G,Z,W)=>{e.font="600 11px ui-monospace,Menlo,monospace";let ce=e.measureText(k).width+14;e.fillStyle="#041420d4",e.fillRect(G-ce/2,Z-12,ce,17),x(k,G,Z,11,W)};he>73&&I(Ee,de,he,ee?xt:Vt);for(let k=0;k<8;k++){let G=re-24+k*6;e.fillStyle="#051519af",e.fillRect(G,ye-2,5,5),e.fillStyle=le,e.fillRect(G,ye-1,5*Te(8*r.lock-k,0,1),3)}ye<h-58&&I(we,de,ye+17,r.missile?Vt:le);let v=Te(P.hp/P.max,0,1);if(e.fillStyle="#071923be",e.fillRect(re-O-7,L-J,4,J*2),e.fillStyle=v>.33?Vt:Ot,e.fillRect(re-O-6,L+J*(1-2*v),2,J*2*v),P.kind==="jet"&&(r.tail>.05||P.hitUntil>r.time)){let k=re>l*.62,Z=re+(k?-1:1)*(O+52),W=P.hitUntil>r.time?P.part+"\u53D7\u635F":ze?"\u54AC\u5C3E \xD71.5":"\u54AC\u5C3E "+Math.floor(100*r.tail)+"%";I(W,Z,L+3,ze?Ve:xt),g(Z-30,L+12,Z+30,L+12,"#082338"),g(Z-30,L+12,Z-30+60*Te(r.tail,0,1),L+12,ze?Ve:xt)}if(r.lead&&N<1e3){let k=H(r.lead);if(k){let[G,Z]=k,W=r.gunLine?Ve:xt;if(Math.hypot(G-re,Z-L)>18&&(e.setLineDash([3,5]),g(re,L,G,Z,"#adffffaa"),e.setLineDash([])),s.zoom>.2&&Math.abs(Z-b)>9&&Math.abs(G-A)<95){let ce=b+Math.sign(Z-b)*Math.min(43,Math.abs(Z-b));g(A-4,ce,A+4,ce,W),g(A,b+Math.sign(Z-b)*7,A,ce,"#a6f7ee87")}p(G,Z,s.zoom>.2?11:8,W);for(let ce of[-1,1])g(G+ce*6,Z,G+ce*12,Z,W);r.gunLine&&p(G,Z,2.6,Ve)}}e.restore()}else if(P.team)for(let ee of[-1,1]){g(re+ee*oe,L-oe,re+ee*oe,L+oe,Y);for(let ge of[-1,1])g(re+ee*oe,L+ge*oe,re+ee*oe*.48,L+ge*oe,Y)}else g(re-5,L-7,re,L-11,Y),g(re,L-11,re+5,L-7,Y)}if(!r.respawn&&r.time>0){r.lastWreck!=null&&!r.incoming&&!r.hunter&&r.pieces.some(z=>z.source===r.lastWreck&&!z.side&&z.age<2.6)&&x("\u6309\u4F4F Y \u89C2\u5BDF\u6B8B\u9AB8",d,h*.8+22,12,Vt);let P=r.rival&&!r.bots[0].lost?r.bots[0]:r.core?.hp?r.core:r.op===1&&r.bots.find(z=>z.hp&&z.dest&&!z.bombed)||r.target,N=r.target&&r.target.hp>0&&Tt(t,r.target)<980&&r.gunLine;if(r.mark){let z=r.mark;if(r.task||x(r.faded?"\u4FE1\u53F7\u4E2D\u65AD":"\u25C6 \u8FFD\u8E2A  \xB7  Tab \u89E3\u9664",S,U-w-12,11,Ve),!r.faded&&!H(z)){let Y=Xe(Math.atan2(z.x-t.x,t.z-z.z)-t.h),te=Math.atan2(z.y-t.y,Math.hypot(z.x-t.x,z.z-t.z))-t.pitch,ue=Math.abs(te)>Math.abs(Y),re=r.sideHint,L=ue?d:d+re*(d-79),C=ue?te>0?78:h-82:h*.36,oe=Math.round(Tt(t,z));e.fillStyle="#041321cb",e.fillRect(L-65,C-19,130,43),x(ue?te>0?"\u25B2 \u62C9\u5347":"\u25BC \u4FEF\u51B2":re<0?"\u25C0 A \u5DE6\u8F6C":"D \u53F3\u8F6C \u25B6",L,C,14,Ve),x(oe+" m  \xB7  "+Math.round(Math.abs(ue?te:Y)*57.296)+"\xB0",L,C+17,12,Vt)}}else if(P&&P.hp>0&&!H(P)){let z=Xe(Math.atan2(P.x-t.x,t.z-P.z)-t.h),Y=Math.atan2(P.y-t.y,Math.hypot(P.x-t.x,t.z-P.z))-t.pitch;Math.abs(z)<Math.abs(Y)?x(Y>0?"\u25B2 \u62C9\u5347":"\u25BC \u4FEF\u51B2",d,Y>0?74:h-65,15,Ve):x(z<0?"\u25C0 \u8FFD\u51FB":"\u8FFD\u51FB \u25B6",d+Math.sign(z)*(d-56),h*.34,15,Ve)}if(N||r.hot){let z=r.target&&H(r.target),Y=z&&Math.abs(z[0]-d)<130&&Math.abs(z[1]-h*.546)<90?d+(z[0]<d?1:-1)*Math.min(158,d-72):d;e.fillStyle="#05151ec9",e.fillRect(Y-66,h*.546-16,132,23),x(r.hot?"\u8FC7\u70ED \xB7 \u677E\u5F00\u5DE6\u952E":"\u5BF9\u51C6  /  \u5DE6\u952E\u70B9\u5C04",Y,h*.546,12,r.hot?Ve:Xt)}}if(r.thermal){x("\u76F8\u4F4D\u8D2F\u7A7F   "+r.thermal.toFixed(1)+" s",d,h*.18,17,xt),e.shadowBlur=0,e.fillStyle="#75d9f419";for(let P=0;P<h;P+=5)e.fillRect(0,P,l,1)}let K=[0,5,20,28,45,60,71,75][r.phase];if(r.op===2&&r.phase>=2&&r.time-K<3.3&&!r.respawn&&!r.thermal&&!r.incoming){let P=["","","\u654C\u673A\u54AC\u5C3E\u3000 /\u3000 \u6765\u88AD\u65F6\u6309 C","\u8230\u961F\u5F39\u5E55\u3000 /\u3000 \u6309\u4F4F B \u63A0\u6D77","\u53CB\u8230\u6C42\u63F4\u3000 /\u3000 \u62E6\u622A\u4E09\u67B6\u8F70\u70B8\u673A","\u76F8\u4F4D\u6B66\u5668\u5C31\u7EEA\u3000 /\u3000 \u6309 T \u8D2F\u7A7F\u654C\u7FA4","\u53D1\u73B0\u6307\u6325\u8230\u3000 /\u3000 \u7B49\u5F85\u62A4\u76FE\u5931\u6548","\u62A4\u76FE\u89E3\u9664\u3000 /\u3000 \u6309 R \u6807\u8BB0\u6307\u6325\u8230"][r.phase],N=Math.max(108,h*.17);e.fillStyle="#081824c7",e.fillRect(d-144,N-21,288,32),x(P,d,N,14,Ve)}if(r.combo>1&&r.time-r.last<5&&(x("\xD7"+r.combo,l-32,h*.26,30,Ve,"right"),e.fillStyle=Ve,e.fillRect(l-128,h*.26+9,96*(1-(r.time-r.last)/5),3)),r.time-r.last<.32&&(e.fillStyle="rgba(255,175,78,"+.115*(1-(r.time-r.last)/.32)+")",e.fillRect(0,0,l,h)),r.hit)for(let P of[-1,1])for(let N of[-1,1])g(A+P*6,b+N*6,A+P*15,b+N*15,Ve);if(t.shield>0&&!r.respawn&&x("\u4FDD\u62A4  "+t.shield.toFixed(1)+" s",22,h-131,11,xt,"left"),r.hunter?.hp&&!r.incoming&&!r.respawn){let P=r.hunter,N=Xe(Math.atan2(P.x-t.x,t.z-P.z)-t.h);x((N<0?"\u5DE6\u540E\u65B9":"\u53F3\u540E\u65B9")+"\u8FFD\u5175  "+Math.round(P.range)+" m   /   "+(r.task?.defend?"\u50DA\u673A\u56DE\u9632\u4E2D":!r.rival&&r.radio<=r.time?"1 \u547C\u53EB\u63A9\u62A4 \xB7 Z \u81EA\u884C\u8BF1\u8D8A":r.mark===P?"Z \u51CF\u901F\u8BF1\u8D8A":r.mark?"\u53CC\u6309 Tab \u6362\u8FFD\u5175 \xB7 Z \u51CF\u901F":"Tab \u76EF\u8FFD\u5175 \xB7 Z \u51CF\u901F"),d,h*.89,14,Ot)}if(!r.incoming&&!r.respawn&&r.zone?.site.scan>.08){let P=(1-r.zone.site.scan)*3,N=Math.max(140,h*.245);e.fillStyle="#321806d9",e.fillRect(d-142,N-19,284,31),x("\u8230\u9632\u9501\u5B9A  "+P.toFixed(1)+" s   /   \u964D\u5230 90 m \u4EE5\u4E0B",d,N+2,13,Ve)}if(r.incoming&&r.threat&&!r.respawn){let{gap:P,yaw:N,ship:z}=r.threat,Y=.5+.5*Math.cos(r.time*12),te=N<0?-1:1,ue=Math.max(150,h*.274),re=Math.abs(N)<.6?"\u6B63\u524D":Math.abs(N)>2.6?"\u6B63\u540E":te<0?"\u5DE6\u4FA7":"\u53F3\u4FA7";e.save();let L=e.createLinearGradient(0,0,l,0);L.addColorStop(0,"#ff2900"),L.addColorStop(.18,"#ed240000"),L.addColorStop(.82,"#ed240000"),L.addColorStop(1,"#ff2900"),e.globalAlpha=.13+.17*Y,e.fillStyle=L,e.fillRect(0,0,l,h),e.globalAlpha=1,e.fillStyle="#33080ced",e.fillRect(d-149,ue-25,298,55),e.fillStyle="#ff5133",e.fillRect(d-149,ue-25,298,3),x((z?"\u8230\u9632\u5BFC\u5F39":"\u5BFC\u5F39\u6765\u88AD")+"   "+re+"   "+Math.round(P)+" m",d,ue-2,16,"#ffb297"),x(r.flare?r.evade?"\u5168\u529B\u8F6C\u5411\u89C4\u907F":"\u7A7A\u683C  /  \u6025\u95EA\u89C4\u907F":"\u6309 C  /  \u91CA\u653E\u70ED\u8BF1\u5F39",d,ue+20,16,Vt),e.translate(S,U),e.rotate(N),e.fillStyle="#ff5336",e.beginPath(),e.moveTo(0,-w+7),e.lineTo(-8,-w-9),e.lineTo(8,-w-9),e.fill(),e.restore()}if(r.until>r.time&&!r.respawn&&x(r.notice,d,h*.8,18,Ve),r.respawn&&r.rotation&&!r.over){let P=Dt[r.nextJet],N=r.nextJet===3?"\u5F3A\u5316\u8C03\u62E8":r.nextJet===4?"\u9884\u5907\u8C03\u62E8":"\u5E38\u5907\u5EA7\u673A",z=r.nextJet===3?xt:r.nextJet===4?Ve:Xt,Y=h*.48;e.fillStyle="#02090f82",e.fillRect(0,0,l,h),e.fillStyle="#061821ee",e.fillRect(d-186,Y-75,372,154),x("\u6218\u673A\u635F\u6BC1\u3000 /\u3000 "+N,d,Y-47,13,z),x(P.name,d,Y-14,23,Vt),x("\u8010\u4E45 "+P.hp+"\u3000\xB7\u3000\u5BFC\u5F39\u8865\u7ED9 "+P.reload.toFixed(2)+" \u79D2",d,Y+10,13,z),x(r.nextJet===4?"\u8DDF\u7D27\u7F16\u961F \xB7 \u6309 1 \u8BF7\u6C42\u63A9\u62A4":r.nextJet===3?"\u9AD8\u901F\u622A\u51FB \xB7 \u8FD1\u8EAB\u6536\u6CB9\u9632\u6B62\u51B2\u8FC7\u5934":"\u4ECE\u822A\u6BCD\u540E\u65B9\u590D\u98DE \xB7 \u6309\u4F4F B \u8FD4\u56DE\u6218\u533A",d,Y+34,12,Vt),x(r.respawn.toFixed(1)+" \u79D2\u540E\u51FA\u51FB",d,Y+61,13,z),e.fillStyle=z,e.fillRect(d-186,Y+76,372*(1-r.respawn/2.3),3)}else r.respawn&&!r.rival&&!r.over&&(e.fillStyle="#040c1688",e.fillRect(0,0,l,h),x("\u6218\u673A\u635F\u6BC1  /  "+r.cause+" \u51FB\u843D",d,h*.41,22,Ot),x("\u6765\u88AD\u6309 C \u5E72\u6270\u3000\xB7\u3000\u7A7A\u683C\u6025\u95EA",d,h*.49,17,Vt),x(r.respawn.toFixed(1)+" s  \u540E\u91CD\u65B0\u51FA\u51FB",d,h*.56,15,Xt));t.warning&&x(t.warning,d,h*.25,18,Ve)}}function D0(n=512){let e=967,t=()=>(e=1664525*e+1013904223>>>0)/4294967296,i=new Float32Array(n*n),s=new Float32Array(n*n);for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=h>n/2?h-n:h,f=l>n/2?l-n:l,d=u*u+f*f;if(!d)continue;let g=Math.sqrt(d),x=t()*2*Math.PI,p=Math.exp(-145/d-47e-6*d)*(.16+((.31*u+.95*f)/g)**2)*Math.sqrt(-2*Math.log(Math.max(1e-4,t())))/Math.pow(g,1.9);i[l*n+h]=Math.cos(x)*p,s[l*n+h]=Math.sin(x)*p}function o(l,h){for(let u=1,f=0;u<n;u++){let d=n>>1;for(;f&d;)f^=d,d>>=1;if(f^=d,u<f){let g=l+u*h,x=l+f*h,p=i[g],m=s[g];i[g]=i[x],s[g]=s[x],i[x]=p,s[x]=m}}for(let u=2;u<=n;u*=2){let f=Math.PI*2/u,d=Math.cos(f),g=Math.sin(f);for(let x=0;x<n;x+=u){let p=1,m=0;for(let M=0;M<u/2;M++){let _=l+(x+M)*h,y=_+u/2*h,E=i[y]*p-s[y]*m,T=i[y]*m+s[y]*p;i[y]=i[_]-E,s[y]=s[_]-T,i[_]+=E,s[_]+=T;let A=p*d-m*g;m=p*g+m*d,p=A}}}}for(let l=0;l<n;l++)o(l*n,1);for(let l=0;l<n;l++)o(l,n);let r=new Float32Array(n*n*4),a=[0,0,0,0];for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=l*n+h;r[u*4]=i[l*n+(h+1)%n]-i[l*n+(h+n-1)%n],r[u*4+1]=i[(u+n)%i.length]-i[(u+i.length-n)%i.length],r[u*4+2]=i[u],r[u*4+3]=s[u];for(let f=0;f<4;f++)a[f]+=r[4*u+f]**2}let c=a.map(l=>n/Math.sqrt(l));return Uint8Array.from(r,(l,h)=>Math.round(127.5+Math.min(127,Math.max(-127,l*c[h%4]*(h%4===1?50:38)))))}var U0=`uniform vec4 vessel;
uniform vec4 rings[4],blastLight;uniform int ringCount;
uniform sampler2D contact;uniform float activeWake;
uniform sampler2D field,cloudMap;
uniform float clock,day,shift,coverBias,budget,aspect,velocity,bank,alt,heading;
uniform mat3 eyeRot;
uniform vec3 pos,plane;
uniform vec2 lens;
varying vec2 vUv;
float sat(float a){return clamp(a,0.,1.);}
vec3 cloud(vec3 base,vec2 p,vec2 mid,float width,vec3 ambient,vec3 light){
 vec2 f=(p-mid)*vec2(1.,2.)/width+.5;
 vec3 q=texture2D(cloudMap,clamp(f,0.,1.)).rgb;
 float mask=smoothstep(0.,.09,min(min(f.x,f.y),min(1.-f.x,1.-f.y)));
 return mix(base,base*(1.-q.b)+q.b*ambient*.62+q.r*ambient*.54+q.g*light*.78,mask);
}
float band(vec2 q){return .52+.28*sin(q.y*.0029+q.x*.0013)+.2*cos(q.y*.0061-q.x*.0019);}
// Continuous triangular tiling. Change phase per vertex, retain world-space
// derivatives for mip selection and normalize variance in blend regions.
vec2 hashCell(vec2 id){
 uvec2 key=uvec2(ivec2(id));
 uint h=(key.x*1597334677u)^(key.y*3812015801u);
 h=(h^(h>>16u))*2246822519u;
 h^=h>>13u;
 return vec2(h&65535u,h>>16u)/65536.;
}
vec4 phaseSample(vec2 uv,vec2 cell,vec2 dx,vec2 dy){
 return textureGrad(field,uv+hashCell(cell),dx,dy)-.5;
}
vec4 oceanBand(vec2 uv){
 vec2 grid=mat2(1.,0.,-.57735,1.1547)*uv*2.35;
 vec2 base=floor(grid),f=fract(grid);
 float side=step(1.,f.x+f.y);
 vec3 w=abs(vec3(1.-f.x-f.y,f.x-side,f.y-side));
 w=w*w*(3.-2.*w);
 w*=inversesqrt(dot(w,w));
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 return .5+w.x*phaseSample(uv,base+side,dx,dy)+w.y*phaseSample(uv,base+vec2(1,0),dx,dy)+w.z*phaseSample(uv,base+vec2(0,1),dx,dy);
}

void main(){
 vec2 coord=(vUv-.5)*vec2(aspect,1.);
 vec3 ray=normalize(eyeRot*vec3((vUv-.5)*lens,-1.));
 ray.z=-ray.z;
 vec3 sun=normalize(vec3(.38,.125+.075*(1.-day),1.));
 float lightDot=max(dot(ray,sun),0.);
 vec3 solar=mix(vec3(1.,.94,.815),vec3(1.,.617,.316),day);
 vec3 haze=mix(vec3(.68,.763,.79),vec3(.92,.626,.49),day);
 vec3 high=mix(mix(vec3(.155,.32,.49),vec3(.045,.14,.31),smoothstep(240.,1650.,pos.y)),vec3(.193,.22,.34),day);
 haze=mix(haze,vec3(.51,.61,.69),clamp(coverBias*17.,0.,1.));
 vec3 sky=mix(haze,high,1.-exp(-max(0.,ray.y)*3.5));
 sky+=solar*(.38*pow(lightDot,19.)+.78*pow(lightDot,375.)+1.44*smoothstep(.99983,.99996,lightDot));

 // Only the distant horizon receives a baked cloud bank. Fade it out above cloud base.
 float distant=1.-smoothstep(135.,355.,pos.y-shift);
 if(distant>.001&&ray.y>0.&&ray.y<.54){
  float longitude=atan(ray.x,ray.z);
  vec3 horizon=sky;
  for(int i=0;i<7;i++){
   float a=float(i);
   float d=longitude-a*.8976+.05*sin(a*5.+.014*clock);
   vec2 uv=vec2(atan(sin(d),cos(d)),ray.y+.00031*pos.y);
   uv.x*=mod(a,2.)>.5?1.:-1.;
   vec3 shadow=mix(vec3(.515,.597,.667),vec3(.39,.34,.414),day);
   horizon=cloud(horizon,uv,vec2(0.,.137+.06*sin(4.*a)),1.04+.27*cos(2.*a),shadow,solar);
  }
  sky=mix(sky,horizon,distant*smoothstep(.008,.094,ray.y)*(1.-smoothstep(.36,.54,ray.y)));
 }
 sky=mix(haze+solar*pow(lightDot,48.)*.32,sky,smoothstep(-.02,.058,ray.y));
 vec3 rgb=sky;
 if(ray.y<0.){

 float depth=min(pos.y/max(-ray.y,.001),34000.);
 vec2 p=vec2(pos.x,-pos.z)+depth*ray.xz;
 vec2 delta=p-vec2(plane.x,-plane.z);
 float ch=cos(heading),sh=sin(heading);
 vec2 local=mat2(ch,sh,-sh,ch)*delta;
 // Long swells, crossed wind seas and capillary detail have different fetches.
 vec2 wind=clock*vec2(.009,-.019);
 vec4 weather=oceanBand(p*.000134+wind*.019);
 vec2 swellUV=mat2(.932,-.362,.362,.932)*p*vec2(.00052,.00079)+wind*.24;
 vec4 swell=oceanBand(swellUV+(weather.b-.5)*vec2(.065,-.047));
 float energy=.72+.64*smoothstep(.2,.78,weather.b);
 vec4 disturbance=vec4(0.);
 if(activeWake>.5&&max(abs(delta.x),abs(delta.y))<121.){
  disturbance=texture2D(contact,vec2(p.x,-p.y)/256.+.5/128.);
  disturbance.rgb-=128./255.;
  disturbance*=1.-smoothstep(98.,121.,length(delta));
 }
 float rise=(swell.b-.5)*6.2*energy+disturbance.r*4.25;
 p-=ray.xz*rise*(1.-smoothstep(68.,380.,depth))/max(.23,-ray.y);
 vec2 u=p*vec2(.00343,.0059);
 vec4 a=oceanBand(mat2(.986,.167,-.167,.986)*u*.467+wind*.56);
 vec2 w=u+.043*(a.rg-.5)+.095*(swell.ba-.5);
 vec4 b=oceanBand(w+wind);
 vec4 f=texture2D(field,mat2(.81,-.58,.58,.81)*w*2.137-wind);
 vec4 detail=budget<.59?f:texture2D(field,u*7.791+wind*2.+.16*b.ba);
 vec2 slope=(mat2(.932,.362,-.362,.932)*(swell.rg-.5)*.52+(a.rg-.5)*.72+(b.rg-.5)*.53+(f.rg-.5)*.39+(detail.rg-.5)*.24)*energy;

 float whitewater=0.;
 for(int i=0;i<4;i++){
  if(i>=ringCount)break;
  vec4 hit=rings[i];
  vec2 offset=p-hit.xy;
  if(dot(offset,offset)>14400.)continue;
  float d=length(offset);
  float age=hit.z;
  float radius=(6.+18.*age)*sqrt(hit.w);
  float gap=d-radius+(b.b-.5)*5.;
  float amplitude=hit.w*(1.-smoothstep(.25,3.4,age));
  float rim=exp(-gap*gap/(13.+age*15.));
  slope+=offset/max(.1,d)*amplitude*rim*sin(.55*gap)*.42;
  whitewater+=amplitude*(.85*rim+exp(-d*d/(50.+age*95.)))*(.45+detail.b);
 }
 float hullShade=0.;
 if(vessel.w>.5){
  vec2 d=(p-vessel.xy)/vessel.z;
  if(abs(d.x)<115.&&d.y<90.&&d.y> -365.){
   float aft=80.-d.y;
   float age=max(0.,aft-145.);
   float x=abs(d.x)+(f.r-.5)*3.+(b.b-.5)*.035*age;
   float bow=x-aft*.255;
   float rim=(1.-smoothstep(.5,3.1+aft*.026,abs(bow)))*smoothstep(0.,12.,aft)*(1.-smoothstep(23.,325.,aft));
   float prop=1.-smoothstep(2.,10.+age*.15,abs(x-5.-age*.058));
   prop*=smoothstep(135.,162.,aft)*(1.-smoothstep(4.,215.,age));
   float edge=smoothstep(12.,43.,aft)*(1.-smoothstep(144.,174.,aft))*(1.-smoothstep(1.,5.,abs(x-11.)));
   whitewater+=(rim*.83+prop*.96+edge*.51)*(.24+1.25*detail.b);
   hullShade=(1.-smoothstep(8.,28.,abs(d.x-4.)))*(1.-smoothstep(62.,93.,abs(d.y)));
   slope.x+=sign(d.x)*rim*.26*sin(bow*1.3);
  }
 }
 slope+=disturbance.gb*1.06;
 vec3 normal=normalize(vec3(slope.x,1.,slope.y));
 vec3 refl=reflect(ray,normal);
 float fres=pow(1.-sat(-dot(ray,normal)),3.);
 float glitter=max(0.,dot(refl,sun));
 float shadowAmt=band(p);
 float wave=sat(.41+slope.y*.88+.21*(b.b-.5)+.27*(weather.a-.5));
 vec3 sea=mix(vec3(.012,.058,.083),vec3(.109,.264,.332),wave);
 sea=mix(sea,mix(high,haze,.45),fres*.47);
 float foam=smoothstep(.68,.91,a.b*.28+b.b*.33+f.b*.29+detail.a*.21);
 foam+=smoothstep(1.42,2.46,rise*.68+.96*(b.b-.38)+.54*(f.a-.45))*(.24+detail.b);

 sea*=1.-.44*hullShade;
 sea*=1.+clamp(disturbance.r,-.26,.1);
 foam+=whitewater;
 foam+=disturbance.a*(.72+1.13*detail.b+.38*(f.a-.5));
 sea=mix(sea,vec3(.74,.85,.88),sat(foam)*.87);
 sea*=.68+.53*shadowAmt;
 sea+=vec3(.19,.22,.23)*(detail.b-.5)*sat(-ray.y*3.);
 sea+=solar*(pow(glitter,48.)*.22+pow(glitter,460.)*1.21+pow(glitter,1800.)*1.85)*(.24+.95*shadowAmt);
 sea+=solar*pow(lightDot,34.)*.27*(.2+shadowAmt);
 sea*=mix(vec3(1.),vec3(.76,.715,.77),day);
 if(blastLight.w>.001){
  vec3 toFlash=blastLight.xyz-vec3(p.x,0.,p.y);
  float spec=pow(max(0.,dot(refl,normalize(toFlash))),27.);
  sea+=vec3(1.,.36,.075)*blastLight.w*(.09+spec*2.3)/(1.+dot(toFlash,toFlash)*.000038);
 }
 // A projection of the flying-wing silhouette onto the ocean, disturbed by wave slope.
 vec2 shadowUV=(local+mat2(ch,sh,-sh,ch)*alt*vec2(.42,.99)+slope*alt*.039)/15.;
 float wingX=abs(shadowUV.x);
 float feather=.036+alt*.00185;
 float block=max(wingX-1.,max(shadowUV.y-.46+.77*wingX,-shadowUV.y-.21-.06*cos(wingX*14.)));
 sea*=1.-.48*(1.-smoothstep(-feather,feather,block))*(1.-smoothstep(40.,125.,alt))*shadowAmt;
 float fog=1.-exp(-depth*(.00052+.008*coverBias));
 rgb=mix(sea,haze+solar*.27*pow(lightDot,36.),fog);
 }

 rgb*=1.-.12*dot(vUv-.5,vUv-.5);
 gl_FragColor=vec4(rgb,1.);
}
`;var N0=`varying vec2 uv0;
uniform highp sampler3D density;
// Integrate both sides of the chase plane in one march (two RGBA8 outputs).
layout(location=1) out highp vec4 veil;
uniform vec3 plane;
uniform vec3 pos;uniform mat3 eyeRot;uniform vec2 lens;
uniform float clock,day,shift,coverBias;
uniform int samples;
float noise3(vec3 p,float level){return textureLod(density,p,max(0.,level)).r;}
void main(){
 veil=vec4(0.);
 vec3 dir=normalize(eyeRot*vec3((uv0-.5)*lens,-1.));
 float vy=abs(dir.y)<.0001?(dir.y<0.?-.0001:.0001):dir.y;
 vec2 crossing=(vec2(182.,447.)+shift-pos.y)/vy;
 float start=max(0.,min(crossing.x,crossing.y));
 float end=min(4150.,max(crossing.x,crossing.y));
 if(end<=start){gl_FragColor=vec4(0.);return;}
 vec3 sun=normalize(vec3(.38,.20-day*.075,-1.));
 float mu=max(0.,dot(dir,sun));
 float silver=pow(mu,12.);
 float glow=pow(mu,58.);
 float split=clamp(dot(plane-pos,dir),0.,85.);
 vec3 lightStep=sun*vec3(.00072,.00168,.00081);
 vec3 light=mix(vec3(1.,.98,.93),vec3(1.,.59,.34),day);
 vec3 ambient=mix(vec3(.245,.343,.49),vec3(.228,.208,.325),day);
 vec4 fog=vec4(0.);
 // Stable midpoint integration. Near-horizontal rays share the same depth
 // intervals, so crossing the horizon does not drag every sample up/down.
 float span=4150.*inversesqrt(1.+18.*vy*vy);
 float stride=length(dir*vec3(.00072,.00168,.00081))*96.;
 float prev=start;

 for(int i=0;i<32;i++){
  if(i>=samples||fog.a>.988||prev>=end)break;
  float f=float(i+1)/float(samples);
  float nextStep=start+span*f*(.13+.87*f*f);
  float next=min(end,nextStep);
  float width=next-prev;
  float t=prev+.5*width;
  // Prefilter the density volume along long steps. Nearby details survive.
  float lod=log2(max(.0625,(nextStep-prev)*stride*.17));
  prev=next;
  vec3 at=pos+dir*t;at.y-=shift;
  vec3 p=(at-vec3(clock*3.2,0.,clock*1.2))*vec3(.00072,.00168,.00081);
  float deck=noise3(p*.49+vec3(.34,.04,.72),lod-1.);
  float top=min(447.,327.+(deck-.46)*390.);
  float body=smoothstep(182.,223.,at.y)*(1.-smoothstep(top-68.,min(447.,top+49.),at.y));
  if(body<.01)continue;
  float base=noise3(p,lod);
  float curls=noise3(p*3.74,lod+1.9)-.5;
  float grain=noise3(p*10.2,lod+3.35)-.5;
  float n=base+coverBias+.36*curls+.16*grain;
  // Small billows advect in world space. Suppress them beyond the resolving
  // power of each integration interval, keeping the stable midpoint grid.
  float close=1.-smoothstep(40.,215.,t);
  float wisp=0.;
  if(close>0. && body>.08){
   vec3 wind=p*vec3(28.,15.,24.)+vec3(.021,-.043,.016)*clock;
   wisp=close*(noise3(wind+vec3(curls,grain,base)*.2,lod+4.36)-.5);
  }
  float d=body*smoothstep(.37,.61,n+.49*(deck-.5)-.21*(1.-body))*(1.-smoothstep(2350.,4140.,t));
  d=clamp(d*(1.+.72*curls+.95*grain+2.8*wisp),0.,1.12);
  if(d<.001)continue;
  // Density differences along the sun give lit lobes, recessed folds and a
  // narrow scattering rim. Coarser samples carry the soft, longer shadow.
  float front=noise3(p+lightStep*39.,lod);
  float back=noise3(p+lightStep*145.,max(1.3,lod));
  float high=smoothstep(182.,max(227.,top+25.),at.y);
  float slope=clamp((n-front)*3.3,-.72,.72);
  float shadow=smoothstep(.31,.70,.64*front+.36*back+.15*(deck-.5));
  float direct=exp(-shadow*(2.45-1.7*high));
  float edge=pow(max(0.,1.-d),2.)*direct;
  float sunlit=clamp(.16+.39*high+.38*direct+.57*slope-.18*d+.6*wisp+.25*grain,0.,1.);
  vec3 colour=ambient*(.82+.27*high)+light*(
     sunlit*(.71+.14*silver)+edge*(.16+.49*silver+.34*glow)+.09*direct);
  // Compress highlights so backlit edges keep colour at the exit.
  vec3 hot=max(colour-.77,vec3(0.));
  colour=colour-hot+hot/(1.+3.9*hot);
  colour=mix(colour,mix(vec3(.67,.785,.86),vec3(.89,.59,.46),day),smoothstep(600.,3800.,t)*.79);
  // The rear volume is blended before the scene. The front volume attenuates
  // the aircraft, its exhaust and trails together, leaving the HUD untouched.
  float nearWidth=clamp(split-(next-width),0.,width);
  float opacity=d*.028;
  if(nearWidth>0.){
   float a=1.-exp(-opacity*nearWidth*.85);
   veil+=(1.-veil.a)*vec4(colour,1.)*a;
  }
  float a=1.-exp(-opacity*(width-nearWidth));
  fog+=(1.-fog.a)*vec4(colour,1.)*a;
 }
 gl_FragColor=fog;
}
`;function z0(){let e=new Float32Array(884736),t=9123;for(let[s,o]of[[4,.55],[8,.28],[16,.16],[32,.09],[48,.055]]){let r=Float32Array.from({length:s**3},()=>((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5)*o),a=Array.from({length:96},(l,h)=>{let u=h*s/96,f=Math.floor(u),d=u-f;return[f,(f+1)%s,d*d*(3-2*d)]}),c=0;for(let[l,h,u]of a)for(let[f,d,g]of a){let x=s*(l*s+f),p=s*(l*s+d),m=s*(h*s+f),M=s*(h*s+d);for(let _=0;_<96;_++){let[y,E,T]=a[_],A=(r[x+y]*(1-T)+r[x+E]*T)*(1-g)+(r[p+y]*(1-T)+r[p+E]*T)*g,b=(r[m+y]*(1-T)+r[m+E]*T)*(1-g)+(r[M+y]*(1-T)+r[M+E]*T)*g;e[c++]+=A*(1-u)+b*u}}}let i=new Ur(Uint8Array.from(e,s=>Math.max(0,Math.min(255,128+s*255))),96,96,96);return i.format=ps,i.wrapS=i.wrapT=i.wrapR=un,i.magFilter=zt,i.minFilter=on,i.generateMipmaps=!0,i.needsUpdate=!0,i}var MM="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}";function F0(n,e,t){let i=new An(1,1,{depthBuffer:!1,count:2}),s=new Xn(2,2),o=(d,g,x={})=>{let p=new zi;return p.add(new Ze(s,new wt({vertexShader:MM,fragmentShader:d,uniforms:g,depthTest:!1,depthWrite:!1,...x}))),p},r={value:28},a=o(N0,{...n,density:{value:t},samples:r}),c=d=>o("varying vec2 uv0;uniform sampler2D cloudTexture;void main(){gl_FragColor=texture2D(cloudTexture,uv0);}",{cloudTexture:{value:d}},{transparent:!0,premultipliedAlpha:!0}),l=c(i.textures[0]),h=c(i.textures[1]),u=!1;function f(d,g,x){let p=n.pos.value.y;if(p>456+n.shift.value&&n.eyeRot.value.elements[7]*-1>Math.hypot(n.lens.value.x*n.eyeRot.value.elements[1],n.lens.value.y*n.eyeRot.value.elements[4])*.72){f.width=0;return}n.budget.value<.58&&(u=!0),n.budget.value>.8&&(u=!1),r.value=n.budget.value<.34?15:x===1?20:x===2?32:u?20:28;let m=n.budget.value<.34?195:x===1?244:x===2?480:u?230:384;if(f.width=m,i.setSize(m,Math.round(m/n.aspect.value)),d.setRenderTarget(i),d.render(a,e),d.setRenderTarget(g),d.render(l,e),Math.max(p,n.plane.value.y)+86>182+n.shift.value&&Math.min(p,n.plane.value.y)-86<447+n.shift.value)return h}return f}var ne=n=>document.querySelector(n);async function SM(){let n=ne("#world"),e=n.parentElement,t=L0(ne("#hud")),i=new Ml({canvas:n,antialias:!0,powerPreference:"high-performance"}),s=new zi,o=new Wt(53,1,.4,15e3),[r,a]=await Promise.all([new Dl().parseAsync(Uint8Array.from(atob(hullData[0]),q=>q.charCodeAt(0)).buffer,""),new Bs().loadAsync("data:image/png;base64,"+hullData[1])]),c=r.scene,l=new ds(16772563,3.1),h=new Zo(14085631,4481141,2.15),u=new ds(11654399,1.15);u.position.set(-.7,.29,.6),s.add(c,l,h,u),i.info.autoReset=!1,s.fog=new Po(11324634,53e-5);let f=document.createElement("canvas");f.width=256,f.height=128;let d=f.getContext("2d"),g=d.createLinearGradient(0,0,0,128);for(let[q,De]of[[0,"#628caa"],[.4,"#c4d4e2"],[.49,"#fff6dd"],[.52,"#566f85"],[1,"#0e202c"]])g.addColorStop(q,De);d.fillStyle=g,d.fillRect(0,0,256,128),d.fillStyle="#fff",d.fillRect(41,23,49,7);let x=new ki(f);x.mapping=Xr,x.colorSpace=Ut,s.environment=x,s.environmentIntensity=1.7;let p=512,m=new oi(D0(p),p,p);m.wrapS=m.wrapT=un,m.magFilter=zt,m.minFilter=on,m.generateMipmaps=!0,m.needsUpdate=!0;let M={field:{value:m},cloudMap:{value:a},eyeRot:{value:new Qe},lens:{value:new Se},pos:{value:o.position},plane:{value:c.position}};for(let q of["clock","velocity","bank","heading","alt","aspect","day","budget","shift","coverBias"])M[q]={value:0};let _=R0(M);s.add(_);let y=new zi,E=new Gi(-1,1,1,-1,0,1),T=new Ze(new Xn(2,2),new wt({uniforms:M,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:U0}));y.add(T);let A=Gm(),b=1,w=z0(),S=Kn.map(q=>_d(w.image,q)),U=q=>S[C.mode](q),B=F0(M,E,w),H=new An(1,1,{depthBuffer:!1}),V=new zi;V.add(new Ze(T.geometry,new wt({vertexShader:T.material.vertexShader,depthWrite:!1,depthTest:!1,uniforms:{skySea:{value:H.texture}},fragmentShader:"varying vec2 vUv; uniform sampler2D skySea;void main(){gl_FragColor=texture2D(skySea,vUv);}"})));let Q=v0(c),K=0,P=g0(c,U,m),N=x0(c,w),z=y0(s,M),Y=_0(s),te=[-1,1].map(q=>va(c,q*2.8,.12,3.97,M.field)),ue=(q,De,Be)=>oo(m,q,-De,Be),re=m0(s,c,M),L,C,oe=1,ee=!1,ge=ar(),ze=!1,le=!1,Ue=!1,O=0,J=Bm(),D=0,de=.84,he=0,ye=!0,fe=0,Ee=0,we=0,I=0,v=0,k=[],G="\u2013",Z=Qm(),W=new Set,ce=new Set,xe=(...q)=>+q.some(De=>W.has(De)),ve=null,Fe=0,me=!1,Pe=!1,qe=()=>!ne("#tactical").hidden,Ke=()=>le&&!C.respawn&&(W.has("Digit4")||ve!=null&&performance.now()-ve>=Gl),Le=!1,Je=0,et=["power","keys","mouse"],st=0;try{st=Math.max(0,et.indexOf(localStorage.getItem("ninth.input")))}catch{}let X=st!==2,Me=Pd(ne,()=>st,Ae);ne("#changeLayout").onclick=pe,ne("#resumePilot").onclick=()=>lt("#tuner");let ae=()=>Me.hint(["W S \u8C03\u901F\u3000E \u62AC\u5934\u3000Q \u4FEF\u51B2\u3000A D \u8F6C\u5411","W \u62AC\u5934\u3000S \u4FEF\u51B2\u3000X Z \u8C03\u901F\u3000A D \u8F6C\u5411","\u9F20\u6807\u5F15\u5BFC\u3000W S \u8C03\u901F\u3000A D \u8F6C\u5411"][st]);function pe(){st=(st+1)%3,X=st!==2,Me.read();try{localStorage.setItem("ninth.input",et[st])}catch{}document.pointerLockElement&&document.exitPointerLock(),ve=null,Fe=0,W.clear(),ce.clear(),Je=0,Le=!1,ge=ar(),ge.p=L.pitch,Ae()}let Re=dm(),be=I0(ne),$e=Zm(),ft=fd(),It=ym(()=>ft.zone.raids>=3,Re.qualified),tt=tm(),Mn=0,_t=!1,In=matchMedia("(prefers-reduced-motion: reduce)").matches,Jn=!1,$n=!1,hr,ci=null,an=0,Qn=!1,Ji=!1,Sn=!1,wn=()=>!ne("#briefing").hidden,vs=[["\u672C\u673A","",40,""],["\u65E0\u4EBA\u673A","drone",29,"\u65E0\u5C3E\u77ED\u7FFC\u3000 /\u3000 \u822A\u5411\u5E73\u7A33\uFF0C\u6293\u4F4F\u7B2C\u4E00\u6B21\u4EA4\u53C9\u70B9\u5C04"],["\u6218\u6597\u673A","line",33,"\u53CC\u5782\u5C3E\u3000 /\u3000 \u7559\u610F\u51CF\u901F\u8BF1\u8D8A\uFF0C\u6536\u6CB9\u4FDD\u6301\u5728\u5B83\u8EAB\u540E"],["\u622A\u51FB\u673A","elite",39,"\u524D\u7FFC\u4E0E\u4E09\u89D2\u4E3B\u7FFC\u3000 /\u3000 \u6A2A\u5207\u62A2\u4F4D\uFF0C\u9632\u5907\u9AD8\u7A7A\u738B\u724C\u4FEF\u51B2"],["\u8F70\u70B8\u673A","heavy",71,"\u5BBD\u7FFC\u56DB\u53D1\u3000 /\u3000 \u4F18\u5148\u62E6\u622A\uFF0C\u8230\u70AE\u524A\u5F31\u540E\u518D\u53D1\u5C04\u5BFC\u5F39"]],$i=0,Fl=vs.map(([q],De)=>{let Be=document.createElement("button");return Be.textContent=q,Be.onclick=()=>Qi(De),ne("#types").append(Be),Be});function Qi(q){$i=q,Fl.forEach((De,Be)=>De.setAttribute("aria-pressed",String(Be===q))),ne("#trait").textContent=vs[q][3],ne("#intel .eyebrow").textContent="\u673A\u578B\u8BC6\u522B\u3000 /\u3000 0"+(q+1)+" \u2014 05",ne("#hangar").hidden=!!q,ye=!0}Qi(0);let co=Wm(ne,ft,q=>{Qi(0),L=rr(q),ye=!0},q=>{ci=q,ne("#briefing").hidden=!0,ur(0,!0)}),ur=(q,De=!1,Be=!1,At=!1)=>{Sn=At,Ji=Be,Qi(0),Qn=De,an=q,b=A.side(q),Ye(),ke(!0)},dr=Ym(ne,ft,ur),R=Xm(ne,It,A,ur,q=>{oe=Kn[A.mode].day??pn[q].day,ye=!0});function j(){({b:C,f:L}=Um(ft.current)),ge=ar(),O=0,oe=1,We=null,z.reset(),ne("#reelStage").textContent="01\u3000 /\u3000\u4F4E\u7A7A\u63A5\u8FD1",ye=!0}function ie(){C&&ke(!1),ci=null,Ji=Qn=Sn=$n=!1,an=0,ze=ee=!1,ne("#perf").hidden=!0,ne("#garage").hidden||ne("#cancel").click(),ne("#ladder").hidden||dr.key({code:"Escape",preventDefault(){}}),R.show(0),co.refresh(),Qi(0),Z.enabled()||(Jn=!1,ne("#frontSound").textContent="\u25B6 \u6709\u58F0\u91CD\u64AD  \xB7  M"),_t=!0,ne("#briefing").classList.add("cinema"),ne("#rankList").hidden=!0,ne("#pilotTip").textContent=ae()+Me.hint("\u3000F \u56DE\u5E73"),ne("#duty").textContent="\u65E5\u8680\u6D82\u88C5\u3000 /\u3000\u6F6E\u773C "+Re.raids+"\u3000\u730E\u96BC "+Re.hunts+(Re.qualified()?"\u3000\u5DF2\u89E3\u9501 \xB7 \u4F5C\u6218\u4E2D\u5FC3":"\u3000\u5404\u51FB\u843D 3 \u67B6")+(Re.local?"":"\u3000\u4EC5\u672C\u6B21\u6709\u6548"),ne("#topRun").textContent=tt.best.toLocaleString(),ne("#lastRun").textContent=tt.last?tt.last.score.toLocaleString()+"  /  "+ha(tt.last.time):"\u2014",ne("#localNote").textContent=tt.local?"\u672C\u673A\u6311\u6218\u8BB0\u5F55":"\u4EC5\u672C\u6B21\u4F1A\u8BDD\u6709\u6548",ne("#reelToggle").textContent=In?"\u64AD\u653E\u6F14\u51FA":"\u6682\u505C\u6F14\u51FA",j(),Ae()}function se(){n.style.opacity="",_t=!1,ne("#briefing").classList.remove("cinema"),Ye(),R.show(Math.min(2,It.masks.filter(Boolean).length)),Ae()}function $(){_t&&se(),ne("#garage").hidden||ne("#cancel").click(),ne("#ladder").hidden||dr.key({code:"Escape",preventDefault(){}}),ne("#briefing").hidden=!0,$n=!0,ci=null,ur(0,!1,!1,!0)}function _e(){if(C.over){ie();return}ke(!1),tt.update(C,!0),C.over=!0,Ae()}ne("#homePage").onclick=ie,ne("#scramble").onclick=ne("#returnRun").onclick=$,ne("#campaigns").onclick=se,ne("#garageLink").onclick=()=>{se(),ne("#assigned").click()},ne("#ranks").onclick=()=>{let q=ne("#rankList");q.hidden=!q.hidden,q.innerHTML=tt.list.map((De,Be)=>"<div>0"+(Be+1)+"\u3000"+De.score.toLocaleString()+" \u5206\u3000\xB7\u3000"+De.kills+" \u51FB\u843D\u3000\xB7\u3000"+ha(De.time)+"</div>").join("")||"\u9996\u6B21\u51FA\u51FB\u540E\u8BB0\u5F55\u524D\u4E94\u540D"},ne("#reelToggle").onclick=q=>{In=!In,q.currentTarget.textContent=In?"\u64AD\u653E\u6F14\u51FA":"\u6682\u505C\u6F14\u51FA",ye=!0};function Ce(){Jn=!Jn,Jn&&(Z.enabled()||(Z.toggle(),ne("#sound").textContent="\u97F3\u6548 \u5F00"),Z.unlock(),In||(Mn=performance.now()+4e3,j())),ne("#frontSound").textContent=Jn?"\u6F14\u51FA\u97F3\u6548 \u5F00  \xB7  M":"\u25B6 \u6709\u58F0\u91CD\u64AD  \xB7  M",ye=!0}ne("#frontSound").onclick=Ce,ne("#front").addEventListener("click",q=>{!Jn&&!In&&!q.target.closest("button,a,input")&&Ce()}),addEventListener("pagehide",()=>tt.update(C,!1,!0));function Ne(){ke(!1);let q=C.rival,De=!Sn&&!Ji&&!Qn&&C.over&&C.success?Math.min(2,an+1):an;ci=null,Sn=!1,Ji=!1,Qn=!1,ne("#perf").hidden=!0,Ye(),R.show(De),co.refresh(),q&&dr.show(),Ae()}function Ae(){ne("#zoneRecord").textContent=ft.zone.wins+" \u80DC \xB7 \u9A7B\u5B88 "+ft.zone.best+" s \xB7 "+(ft.zone.raids>=3?"\u25C6 \u7834\u7F51\u5148\u950B":"\u7834\u7F51\u593A\u80DC "+ft.zone.raids+" / 3"),ne("#cycle").textContent="\u6362\u654C "+Me.key("KeyR"),ne("#tactics").disabled=C.over,_t&&(ne("#pilotTip").textContent=ae()+Me.hint("\u3000F \u56DE\u5E73")),ne("#pilot").textContent=["\u952E\u76D8 \u2160 O","\u952E\u76D8 \u2161 O","\u9F20\u6807 O"][st],ne("#lock").hidden=X,ne("footer aside").textContent=ae(),ne("#desc").textContent=ae()+Me.hint("\u3002F \u56DE\u5E73\uFF0CShift \u52A0\u529B\uFF0C\u6309 O \u5FAA\u73AF\u5207\u6362\u9A7E\u9A76\u65B9\u5F0F\u3002")+(X?"\u8F7B\u70B9\u5FAE\u8C03\uFF0C\u677E\u624B\u4FDD\u6301\u89D2\u5EA6\uFF0C\u9F20\u6807\u53EA\u5F00\u706B\u3002":"\u4E3B\u52A8\u5411\u9752\u5708\u79FB\u52A8\u65F6\u5FAE\u8C03\uFF0C\u5F00\u706B\u4E0D\u63A5\u7BA1\u65B9\u5411\u3002"),ne("#lock").textContent=Le?"\u5173\u95ED\u8FB9\u8F6C L":document.pointerLockElement?"\u91CA\u653E\u9F20\u6807 L":"\u9501\u9F20\u6807 L",ne("#start").textContent=C.endless&&C.over?"\u4E3B\u754C\u9762 \u21B5":C.over?C.rival?"\u738B\u724C\u699C \u21B5":"\u6218\u5F79 \u21B5":le?"\u6682\u505C P":C.time?"\u7EE7\u7EED P":"\u51FA\u51FB \u21B5",ne("#hint").hidden=wn()||qe()||le||!ne("#help").hidden||!ne("#tuner").hidden,C.over&&!C.endless&&(C.rival||C.zone)&&ft.finish(C),C.over&&!C.zone&&!C.duel&&!C.drill&&(It.finish(C),$e.finish(C),A.finish(C),ft.finish(C)),ne("#tuner").hidden||(ne("#log").innerHTML=$e.summary()),ne("#hint").innerHTML=C.over?qm(C):"\u5DF2\u6682\u505C\u3000\xB7\u3000\u6309 P \u7EE7\u7EED",C.endless&&C.over&&(ne("#hint").innerHTML="<strong>"+(C.endless.record?"\u5237\u65B0\u7EAA\u5F55":"\u8FD4\u822A\u5B8C\u6210")+"\u3000"+Math.floor(C.score).toLocaleString()+" \u5206</strong><br>"+ha(C.time)+"\u3000\u51FB\u843D "+C.kills+"\u3000\u9635\u4EA1 "+C.deaths+"\u3000\u5B88\u4F4F "+C.endless.won+" \u8F6E<br>\u6F6E\u773C "+C.endless.raids+"\u3000\u730E\u96BC "+C.endless.hunts+"\u3000 /\u3000\u7D2F\u8BA1\u5404 3 \u67B6\u89E3\u9501\u65E5\u8680<br>\u6700\u9AD8\u5206 "+tt.best.toLocaleString()+"\u3000"+(tt.local?"\u5DF2\u5B58\u672C\u673A":"\u4EC5\u672C\u6B21\u6709\u6548")+"<br>Enter \u4E3B\u754C\u9762\u3000\xB7\u3000N \u518D\u6218"),ne("#restart").hidden=!!C.endless&&!C.over,ne("#map").textContent=C.endless?C.over?"\u4E3B\u754C\u9762":"\u8FD4\u822A\u7ED3\u7B97":C.over?"\u6218\u5F79":"\u8FD4\u56DE\u6218\u5F79",ne("#strike").hidden=!C.zone,ne("#commandWing").hidden=!!C.rival,ne("#skim").hidden=!Sn&&an===0&&C.mode!==1,ne("#thermal").hidden=an!==2,ne("#skim").textContent=(Sn?me?"\u89E3\u9664\u5F52\u961F":"\u5F52\u961F":an===0?"\u538B\u4F4E":an===1?"\u5F52\u961F":"\u63A0\u6D77")+" "+Me.key("KeyB"),ne("header em").textContent=C.endless?"\u65E0\u5C3D\u524D\u7EBF\u3000/\u30005 \u5BF9 5":ci?Dt[ci].name+"\u3000/\u3000\u8BD5\u98DE":Sn?"\u822A\u6BCD\u4E89\u593A\u3000/\u30005 \u5BF9 5":C.drill?"\u62A4\u822A\u6F14\u7EC3\u3000/\u300060 \u79D2":C.rival?"\u6D77\u5CE1\u738B\u724C\u3000/\u3000"+C.rival.name:C.duel?"\u8FFD\u51FB\u4E0E\u53CD\u6740\u3000/\u3000\u7EC3\u4E60":"0"+(an+1)+"\u3000/\u3000"+pn[an].title+" \xB7 "+pn[an].type,ne("#detail").classList.toggle("active",ee),ne("#changeLayout").textContent=["\u952E\u76D8 \u2160 \u21C6 O","\u952E\u76D8 \u2161 \u21C6 O","\u9F20\u6807 \u21C6 O"][st],ne("#tune").classList.toggle("active",!ne("#tuner").hidden),ne("#sun").textContent=oe?"\u843D\u65E5":"\u767D\u663C",ne("#quality").textContent=["\u81EA\u52A8","\u6D41\u7545","\u7CBE\u7EC6"][D]+" "+G+" FPS",ye=!0}function ke(q){!q&&C?.endless&&tt.update(C,!1,!0),q&&Z.unlock(),q||(Le=!1,Je=0),!q&&document.pointerLockElement&&document.exitPointerLock(),q||Z.update(C,!1,L),ve=null,Fe=0,le=q,W.clear(),ce.clear(),k=[],J.clear(),he=0,Ae()}function Ye(){me=!1,z.reset(),L=rr(ci??ft.current),C=Cl(an,It.masks,Qn?.name?0:A.mode,b,Qn,Sn),C.drill=Ji,oe=Kn[C.mode].day??pn[an].day,O=0,Sn&&(hr??=gd(),C.rotation=hr,C.baseJet=ft.current,C.zone.rotations=[]),$n&&(Qp(C),C.endless.best=tt.best),fe=L.h,Ee=we=I=v=0,ee=ze=!1,ge=ar(),ke(!1)}function He(){if(C.over){C.endless?ie():Ne();return}ke(!le)}function lt(q){q==="#tuner"&&(Me.cancel(),ne("#tuner article").scrollTop=0);let De=ne(q);De.hidden?(Ue=le,De.hidden=!1,ke(!1)):(De.hidden=!0,ke(Ue))}let gt=()=>lt("#help");function Rt(){!le||Le||(Le=!0,Je=0,C.notice="\u672A\u80FD\u9501\u5B9A \xB7 \u9760\u5DE6\u53F3\u8FB9\u7F18\u6301\u7EED\u8F6C\u5411\uFF0CL \u5173\u95ED",C.until=C.time+4,Ae())}function Ct(){if(!X){if(document.pointerLockElement){document.exitPointerLock();return}if(Le){Le=!1,Je=0,Ae();return}if(!C.over){if(le||ke(!0),!n.requestPointerLock)return Rt();try{n.requestPointerLock()?.catch(Rt)}catch{Rt()}}}}function rt(q=Pe){ne("#tactical").hidden=!0,ke(q)}function Ge(){if(C.over||wn()||!ne("#tuner").hidden||!ne("#help").hidden)return;Pe=le,ne("#tactical").hidden=!1,ke(!1);let q=Hl(C,L),De=Me.key;ud(C,L,ne("#scope"),ne("#bearing")),ne("#backPilot").textContent=(Pe?"\u7EE7\u7EED\u98DE\u884C":"\u8FD4\u56DE\u6682\u505C")+"\u3000Esc",ne("#supportKey").textContent=De("Digit1"),ne("#supportTitle").textContent=q.recall?"\u53EC\u56DE\u50DA\u673A":q.defend?"\u8BF7\u6C42\u63A9\u62A4":"\u547C\u53EB\u589E\u63F4",ne("#supportText").textContent=q.reason?q.reason+(C.rival||C.respawn||C.radio>C.time?"\u3002":"\u3002\u7528 "+De("Tab")+" \u76EF\u4F4F\u654C\u673A\uFF0C\u63A5\u8FD1\u540E\u518D\u547C\u53EB\u3002"):q.recall?C.task.name+"\u6B63\u5728"+(C.task.defend?"\u63A9\u62A4\u4F60":"\u5939\u51FB\u76EE\u6807")+"\u3002\u70B9\u51FB\u53EC\u56DE\uFF0C\u6062\u590D\u7F16\u961F\u3002":q.defend?"\u6709\u8FFD\u5175\u54AC\u5C3E\uFF0C\u70B9\u51FB\u8BA9\u9644\u8FD1\u50DA\u673A\u56DE\u9632\u3002":"\u70B9\u51FB\u6D3E\u9644\u8FD1\u50DA\u673A\u5939\u51FB\u5F53\u524D\u654C\u673A\u3002\u518D\u6B21\u4E0B\u4EE4\u53EF\u53EC\u56DE\u3002",ne("#supportNow").disabled=!!q.reason,ne("#homeNow").disabled=!C.zone||!!C.respawn,ne("#homeTitle").textContent=me?"\u89E3\u9664\u81EA\u52A8\u5F52\u961F":"\u81EA\u52A8\u5F52\u961F",ne("#homeKey").textContent=De("KeyB"),ne("#homeText").textContent=C.respawn?"\u7B49\u5F85\u590D\u98DE\u3002":C.zone?me?"\u70B9\u51FB\u6062\u590D\u624B\u52A8\u9A7E\u9A76\u3002\u5F52\u961F\u5DE1\u903B\u671F\u95F4\u4E0D\u8BA1\u4E2A\u4EBA\u5360\u70B9\u3002":"\u70B9\u51FB\u8FD4\u56DE\u822A\u6BCD\u5E76\u5DE1\u903B\u3002\u624B\u52A8\u8F6C\u5411\u3001\u4FEF\u4EF0\u6216\u52A0\u529B\u53EF\u63A5\u7BA1\u3002\u98DE\u884C\u4E2D\u4E5F\u53EF\u6309\u4F4F "+De("KeyB")+" \u4E34\u65F6\u5F52\u961F\u3002":"\u81EA\u52A8\u5F52\u961F\u4EC5\u5728\u822A\u6BCD\u4E89\u593A\u548C\u65E0\u5C3D\u524D\u7EBF\u53EF\u7528\u3002",ne("#aimSteps").textContent=De("Tab")+" \u76EF\u654C\u3000\u2192\u3000\u81EA\u5DF1\u8F6C\u5411\u9752\u8272\u63D0\u524D\u91CF\u5708\u3000\u2192\u3000\u6309\u4F4F\u53F3\u952E\u6216 "+De("Digit4")+" \u653E\u5927\u5FAE\u8C03\u3000\u2192\u3000\u91D1\u5708\u65F6\u5DE6\u952E\u70B9\u5C04\u3002\u77ED\u6309\u53F3\u952E\u53D1\u5BFC\u5F39\u3002\u8F85\u52A9\u53EA\u5728\u4E3B\u52A8\u4FEE\u6B63\u540E\u8F7B\u8865\u4FEF\u4EF0\uFF0C\u4E0D\u4EE3\u66FF\u8F6C\u5411\u3002",ne("#deckHelp").textContent=C.endless?"\u5F52\u961F\u4E0D\u7ED3\u675F\u6311\u6218\u3002\u8FD4\u822A\u7ED3\u7B97\u5C06\u4FDD\u5B58\u672C\u6B21\u6210\u7EE9\u5E76\u7ED3\u675F\u98DE\u884C\u3002":"\u6309 G \u8BBE\u7F6E\u952E\u4F4D\u4E0E\u8F85\u52A9\uFF0CAlt \u6216 Esc \u5173\u95ED\u9762\u677F\u3002",ne("#endNow").hidden=!C.endless,ne("#deckAssist").value=be.tuning.assist,ne("#deckValue").textContent=ne("#assistValue").textContent,ge.intent=0,ge.override=!1,ne("#commandDeck").scrollTop=0}ne("#deckAssist").oninput=q=>{ne("#assist").value=q.target.value,ne("#assist").dispatchEvent(new Event("input")),ne("#deckValue").textContent=ne("#assistValue").textContent},ne("#backPilot").onclick=()=>rt(),ne("#supportNow").onclick=()=>{rt(!0),ce.add("Digit1")},ne("#homeNow").onclick=()=>{me=!me,rt(!0)},ne("#endNow").onclick=()=>{rt(!1),_e()},ne("#tactical").onclick=q=>{q.target===ne("#tactical")&&rt()};let Pt={tactics:Ge,map:()=>{if(C.endless){_e();return}!C.over&&C.time>0&&!confirm("\u8FD4\u56DE\u6218\u5F79\u5C06\u653E\u5F03\u5F53\u524D\u67B6\u6B21\uFF0C\u5DF2\u7ED3\u7B97\u7684\u52CB\u7AE0\u4FDD\u7559\u3002")||Ne()},pilot:pe,lock:Ct,sound:()=>{ne("#sound").textContent=Z.toggle()?"\u97F3\u6548 \u5F00":"\u97F3\u6548 \u5173"},start:He,detail:()=>{ee=!ee},tune:()=>lt("#tuner"),done:()=>lt("#tuner"),restart:()=>{C.endless&&!C.over||(Ye(),ke(!0))},sun:()=>{oe=1-oe},quality:()=>{D=(D+1)%3,de=[.84,.52,1][D],k=[],J.reset()},full:()=>document.fullscreenElement?document.exitFullscreen():ne("main").requestFullscreen?.(),manual:gt,close:gt};for(let[q,De]of Object.entries(Pt))ne("#"+q).onclick=Be=>{!ne("#help").hidden&&q!=="close"&&q!=="manual"||!ne("#tuner").hidden&&!["done","tune"].includes(q)||(De(),Ae(),Be.currentTarget.blur())};let ht={Digit3:"priority",Digit2:"strike",Digit1:"command",Space:"dodge",KeyJ:"missile",KeyC:"flare",KeyT:"thermal",KeyR:"cycle",KeyB:"skim"},Pn=["Digit4","KeyH","KeyY","KeyU","KeyX","KeyZ","KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowRight","ArrowLeft","ArrowUp","ArrowDown","ShiftLeft","ShiftRight",...Object.keys(ht)];function li(q){C.over||C.respawn||!ne("#help").hidden||!ne("#tuner").hidden||(le||ke(!0),W.add(q),ht[q]&&ce.add(q))}for(let[q,De]of Object.entries(ht)){if(q==="Digit3")continue;let Be=ne(q==="Digit1"?"#commandWing":"#"+De);Be.onpointerdown=At=>{At.preventDefault(),Be.setPointerCapture(At.pointerId),li(q)},Be.onlostpointercapture=()=>W.delete(q),Be.onclick=At=>{At.detail===0&&(li(q),W.delete(q))}}addEventListener("keydown",q=>{let De=q.code==="AltLeft"||q.code==="AltRight";if(qe()){if(q.repeat)return;De||q.code==="Escape"?(q.preventDefault(),rt()):q.code==="KeyG"?(rt(),Pt.tune()):Me.translate(q.code)==="Digit1"?ne("#supportNow").click():Me.translate(q.code)==="KeyB"&&ne("#homeNow").click();return}if(De&&!wn()&&!q.repeat&&ne("#tuner").hidden&&ne("#help").hidden){q.preventDefault(),Ge();return}if(q.metaKey||q.altKey||q.ctrlKey)return;if(!ne("#tuner").hidden){if(Me.capture(q)||q.repeat)return;(q.code==="KeyG"||q.code==="Escape")&&Pt.tune(),q.code==="KeyO"&&pe();return}if(wn()){if(q.repeat)return;if(_t&&q.code==="KeyM"){Ce();return}if(_t&&q.code==="KeyG"){Pt.tune();return}if(q.code==="Digit8"||_t&&["Enter","Space"].includes(q.code)){q.preventDefault(),$();return}if(_t){if(!/^(Digit[1-7]|KeyH|KeyV|Escape)$/.test(q.code)||(se(),q.code==="Escape"))return}else if(q.code==="Escape"&&ne("#garage").hidden&&ne("#ladder").hidden){ie();return}!dr.key(q)&&!co.key(q)&&R.key(q);return}if(!q.repeat&&ne("#help").hidden&&q.code==="KeyG"){Pt.tune();return}let Be=Me.translate(q.code);if((q.code==="Tab"||q.code==="Space"||q.code.startsWith("Arrow"))&&q.preventDefault(),(Be.startsWith("Arrow")||Be==="Space")&&q.preventDefault(),Be==="Tab"&&le&&ne("#help").hidden&&!C.over){q.preventDefault(),!q.repeat&&!C.respawn&&ce.add("Tab");return}if(q.repeat)return;if(Be==="Slash"||!ne("#help").hidden&&Be==="Escape"){gt();return}if(!ne("#help").hidden)return;if(Pn.includes(Be)){li(Be);return}if(Be==="KeyO"){pe();return}Be==="KeyI"&&(ne("#perf").hidden=!ne("#perf").hidden),Be==="KeyK"&&!C.respawn&&(ze=!ze),Be==="KeyL"&&Ct(),Be==="KeyF"&&(me=!1,ge=ar(),C.focus=0,C.mark=null);let At={KeyM:"sound",KeyP:"start",Enter:"start",KeyN:"restart",KeyV:"detail"}[Be];At&&(!C.over||Be==="Enter"||Be==="KeyN")&&Pt[At](),Be==="Escape"&&le&&ke(!1),Ae()}),addEventListener("keyup",q=>{let De=Me.translate(q.code);W.delete(De)}),addEventListener("blur",()=>{le&&ke(!1)}),document.addEventListener("visibilitychange",()=>{document.hidden&&le&&ke(!1),document.hidden&&_t&&Z.update(C,!1,L)}),e.oncontextmenu=q=>q.preventDefault(),e.addEventListener("mousedown",q=>{q.button===1&&q.preventDefault()}),document.addEventListener("pointerlockchange",()=>{ne("#lock").textContent=document.pointerLockElement?"\u91CA\u653E\u9F20\u6807 L":"\u9501\u9F20\u6807 L"}),document.addEventListener("pointerlockerror",Rt),e.onmouseleave=()=>Je=0,e.onmousemove=q=>{Je=0,!(X||!le||C.respawn||We||q.buttons&4||q.target!==n)&&(Le&&(Je=q.offsetX<e.clientWidth*.055?-1:q.offsetX>e.clientWidth*.945?1:0),Math.abs(q.movementX)+Math.abs(q.movementY)>6&&(C.focus=0),e0(ge,L,be.tuning.gain*(ge.precision??1),q.movementX,q.movementY,e.clientHeight))},e.onmousedown=q=>{C.over||C.respawn||!ne("#help").hidden||!ne("#tuner").hidden||q.button===1||(le||ke(!0),q.button===2&&(ve=performance.now()),q.button===0&&(W.add("MouseGun"),ce.add("MouseGun")))},addEventListener("mouseup",q=>{q.button===0&&W.delete("MouseGun"),q.button===2&&(ve!=null&&le&&!C.respawn&&performance.now()-ve<Gl&&ce.add("KeyJ"),ve=null)}),e.addEventListener("wheel",q=>{if(X||q.ctrlKey||q.metaKey||C.over||C.respawn||!ne("#help").hidden||!q.deltaY)return;q.preventDefault();let De=q.deltaMode?1:Math.min(1,Math.abs(q.deltaY)/70);L.throttle=Te(L.throttle-Math.sign(q.deltaY)*De*.075,0,1),ye=!0},{passive:!1}),new ResizeObserver(()=>{$i&&innerWidth<=820&&Qi(0),ye=!0}).observe(e);let qt=new F,We=null;function bt(){if(W.has("KeyY")&&C.lastWreck!=null&&le&&!C.respawn&&!C.incoming){let q=C.pieces.find(De=>De.source===C.lastWreck&&!De.side)||C.effects.find(De=>De.source===C.lastWreck&&De.main&&De.max-De.life<1.85);if(q)return q}return C.incoming||!W.has("KeyU")||!le||C.respawn||C.rival?null:C.op!==1?C.bots.find(q=>q.hp&&!q.team&&q.id===C.lastWing)||C.bots.find(q=>q.hp&&!q.team&&!q.distress):We&&C.ships.includes(We)?We:C.payloads[0]?.ship||C.ships.reduce((q,De)=>Math.abs(De.z-L.z)<Math.abs(q.z-L.z)?De:q)}function Tn(q){let De=L.h+L.yaw*.21,Be=L.pitch;fe=q===0&&L.time>0?fe:q?fe+Xe(De-fe)*-Math.expm1(-q*(4+be.tuning.camera*.13)):De,Ee=q===0&&L.time>0?Ee:q?Lt(Ee,Be,4+be.tuning.camera*.13,q):Be,we=q===0&&L.time>0?we:q?Lt(we,-L.roll*.18,4,q):0;let At=e.clientWidth/e.clientHeight;Fe=le?Lt(Fe,Ke()&&!We?1:0,13,q):0,o.aspect=At,o.fov=55-17*Fe+9*L.boost+6*C.dash+Te((1.44-At)*13,0,14),o.updateProjectionMatrix();let tn=((ee?34:47)+3*L.boost)*Math.max(1,1.32/At),es=Ee-(ee?.54-.222*Fe:.318);o.position.set(L.x-tn*Math.sin(fe)*Math.cos(es),Math.max(4,L.y-tn*Math.sin(es)),L.z+tn*Math.cos(fe)*Math.cos(es)),o.position.y=Math.max(o.position.y,Ss(o.position.x,o.position.z)+3),I=Lt(I,Te(.26*L.up-.44*(L.load-1),-1.5,1.5),5,q),v=Lt(v,Te(.32*L.slip-.33*L.rr,-1.2,1.2),4,q),qt.copy(c.position),qt.y-=I,qt.x-=Math.cos(fe)*v,qt.z-=Math.sin(fe)*v,o.lookAt(qt),o.rotateX((ee?.115+.067*Fe:.182-.163*Te((25-L.y)/18,0,1))*(1+.13*Fe)),o.rotateZ(we);let gn=.005*C.shock+.013*C.flash+.018*C.gun;if(o.rotateX(gn*Math.sin(L.time*89)),o.rotateY(gn*.62*Math.sin(L.time*108)),We=bt(),We?.course!=null){let Mt=Math.cos(We.course),Ln=Math.sin(We.course),hi=We.age+(We.main?We.max-We.life:0),Ti=48+Math.min(40,hi*7);o.position.set(We.x+Ti*(Mt-.46*Ln),We.y+14+Math.min(24,hi*4),We.z+Ti*(Ln+.46*Mt)),o.position.y=Math.max(o.position.y,Ss(o.position.x,o.position.z)+8),o.lookAt(We.x,We.y+(We.main?10:4),We.z),o.fov=52,o.updateProjectionMatrix()}else if(We?.kind==="ally"){let Mt=We.side*11,Ln=45;o.position.set(We.x-Ln*Math.sin(We.h)+Mt*Math.cos(We.h),We.y+15-Ln*Math.sin(We.pitch),We.z+Ln*Math.cos(We.h)+Mt*Math.sin(We.h)),o.position.y=Math.max(o.position.y,Ss(o.position.x,o.position.z)+8),o.lookAt(We.x+44*Math.sin(We.h),We.y+44*Math.sin(We.pitch)+4,We.z-44*Math.cos(We.h)),o.rotateZ(-We.roll*.18),o.fov=53,o.updateProjectionMatrix()}else if(We){let Mt=We.x<L.x?1:-1;o.position.set(L.x+Mt*65,Math.max(98,L.y+38),L.z+32),o.position.y=Math.max(o.position.y,Ss(o.position.x,o.position.z)+10),o.lookAt(We.x,24,We.z),o.fov=Te(2*Math.atan2(We.id===42?180:106,Math.hypot(o.position.x-We.x,o.position.y-24,o.position.z-We.z))*180/Math.PI,26,72),o.updateProjectionMatrix()}if(_t)zm(o,C,L);else if(wn()){o.fov=40;let Mt=vs[$i][2]*Math.max(1,1.66/At)*($i&&innerHeight<660?1.15:1);$i?o.position.set(L.x-Mt*.38,L.y+Mt*.73,L.z-Mt*.67):o.position.set(L.x-Mt*.57,L.y+Mt*.315,L.z+Mt*.78),o.lookAt(c.position),o.updateProjectionMatrix(),o.projectionMatrix.elements[8]=-.38,o.projectionMatrixInverse.copy(o.projectionMatrix).invert()}o.updateMatrixWorld(),M.eyeRot.value.setFromMatrix4(o.matrixWorld),M.lens.value.set(2/o.projectionMatrix.elements[0],2/o.projectionMatrix.elements[5])}function mn(q){let De=e.clientWidth,Be=e.clientHeight,[At,tn,es,gn]=Om(De,Be,devicePixelRatio,de);H.setSize(es,gn),(n.width!==At||n.height!==tn)&&i.setSize(At,tn,!1),c.position.set(L.x,L.y,L.z),c.rotation.set(eo(L),-L.h,-L.roll,"YXZ"),c.userData.paint=L.type===3?4:L.type===4?5:It.paint>=4?It.paint+2:It.paint,c.userData.ace=L.type<3&&ft.mastered(L.type),c.userData.shot=C.muzzle&&L.hp?C.muzzle.side*Math.max(0,1-(C.time-C.muzzle.time)/.064)**2:0,Q(L);let Mt=Kn[wn()&&!_t?A.mode:C.mode];L.deck=Mt.shift,M.shift.value=Mt.shift,M.coverBias.value=Mt.cover,s.fog.density=53e-5+Mt.cover*.006,K=P(L,oe,de<.65)??K,N(L,oe,de<.65),Tn(q),_.userData.update(o.position,de,L.time,C.zone?.site),re(wn()&&!_t?{...C,bots:[],ships:[],preview:vs[$i][1]}:C,L,tn,de<.65,We,o),Y(L,c,oe,tn,de),z.draw(tn);for(let[Ht,ei]of Object.entries({clock:L.time,alt:L.y,velocity:L.v,bank:L.roll,heading:L.h,aspect:De/Be,day:oe,budget:de}))M[Ht].value=ei;l.position.set(190,oe?62.5:100,-500),l.color.set(oe?16757618:16773075),h.intensity=wn()?1.94:oe?1.18:2.1,s.environmentIntensity=wn()?2.15:oe?1.16:1.72,s.fog.color.set((wn()?A.mode:C.mode)===1?oe?11377036:8493482:oe?14065034:10995412);for(let Ht of te)Ht(o,L,de<.65);i.info.reset(),i.setRenderTarget(H),i.autoClear=!1,i.render(y,E);let Ln=B(i,H,D);if(i.setRenderTarget(null),i.clear(),i.render(V,E),i.render(s,o),Ln&&i.render(Ln,E),n.classList.toggle("thermal",C.thermal>0),Z.update(C,le||_t&&Jn&&!In&&!document.hidden,L,o.matrixWorld.elements),t(L,o,ge,ze||wn(),C,We,Me.hint),C.zone){let Ht=C.zone.site,ei=ne("#strike");ei.disabled=!Ht.hp;let _s=Ht.hp?(Ht.selected?"\u7A7A\u6218 ":"\u5BF9\u5730 ")+Me.key("Digit2"):"\u96F7\u8FBE\u5DF2\u6BC1";ei.textContent!==_s&&(ei.textContent=_s),ei.classList.toggle("active",Ht.selected)}if(_t){let Ht="0"+(["\u4F4E\u7A7A\u63A5\u8FD1","\u641C\u7D22\u76EE\u6807","\u9501\u5B9A\u5B8C\u6210","\u6B66\u5668\u79BB\u67B6","\u5F39\u8F7D\u8FFD\u8E2A","\u76EE\u6807\u51FB\u6BC1"].indexOf(C.reel.stage)+1)+"\u3000 /\u3000"+C.reel.stage;ne("#reelStage").textContent!==Ht&&(ne("#reelStage").textContent=Ht);return}let hi=ne("#commandWing"),Ti=C.task?"\u53EC\u56DE "+Me.key("Digit1"):C.radio>C.time?"\u589E\u63F4\u51B7\u5374 "+Math.ceil(C.radio-C.time)+"s":(C.hunter?.hp?"\u63A9\u62A4 ":"\u589E\u63F4 ")+Me.key("Digit1");hi.textContent!==Ti&&(hi.textContent=Ti),hi.classList.toggle("active",!!C.task||!!C.hunter?.hp&&C.radio<=C.time);let Sa=Math.ceil(C.remaining);for(let[Ht,ei]of[["blue","\u51FB\u843D  "+C.kills],["red",(C.endless?"\u6311\u6218  ":"\u6218\u7EE9  ")+Math.floor(C.score)],["time",C.endless?"\u221E "+ha(C.time):String(Math.floor(Sa/60)).padStart(2,"0")+":"+String(Sa%60).padStart(2,"0")]]){let _s=ne("#"+Ht);_s.textContent!==ei&&(_s.textContent=ei)}for(let[Ht,ei,_s]of[["dodge","\u6025\u95EA",C.evade?Math.ceil(C.evade)+"s":"\u7A7A\u683C"],["thermal","\u76F8\u4F4D",C.charge>=1?"T":Math.floor(100*C.charge)+"%"],["missile","\u5BFC\u5F39",C.missile?Math.ceil(C.missile)+"s":"\u53F3\u952E"],["flare","\u5E72\u6270",C.flare?Math.ceil(C.flare)+"s":"C"]]){let kl=ne("#"+Ht),hd=ei+" "+Me.hint(_s);kl.textContent!==hd&&(kl.textContent=hd),kl.classList.toggle("active",Ht==="missile"?(C.zone?.site.selected?C.zone.site.lock:C.lock)>=1&&!C.missile:Ht==="thermal"?C.charge>=1:Ht==="dodge"?C.dash>0:(C.incoming>0||C.op===1&&!da(ua(C),L))&&!C.flare)}}function Jt(q){let De=he?(q-he)*.001:0;if(he=q,_t&&!In&&!document.hidden){for((!Jn||Z.ready()||performance.now()>Mn)&&(O+=Math.min(.09,De));O>=1/120;)if(O-=1/120,Nm(C,L,1/120)){j();break}let Be=C.reel.hit?Math.max(0,(C.time-C.reel.hit-1.66)/.39):Math.max(0,1-C.time/.32);n.style.opacity=String(1-.96*Be),ye=!0}if(le){let Be={keyboard:X,assist:be.tuning.assist,zoom:Ke(),gas:st===1?xe("KeyX")-xe("KeyZ"):xe("KeyW","KeyX")-xe("KeyS","KeyZ"),boost:xe("ShiftLeft","ShiftRight"),rudder:st===0?0:xe("KeyE")-xe("KeyQ"),bank:xe("KeyD","ArrowRight")-xe("KeyA","ArrowLeft"),pitch:st===0?xe("KeyE","ArrowUp")-xe("KeyQ","ArrowDown"):X?xe("KeyW","ArrowUp")-xe("KeyS","ArrowDown"):xe("ArrowUp")-xe("ArrowDown")};for(me&&(Be.bank||Be.pitch||Be.rudder||Be.boost||Be.gas||Be.zoom||W.has("KeyB")||ge.intent>0||ce.has("Tab")||ce.has("Digit3"))&&(me=!1,Ae()),ge.latch=me,ge.zoom=Fe,ge.assist=Be.assist,O+=Math.min(De,.15);O>=1/120&&!C.over;){let At=.008333333333333333;O-=At;let tn={...Be,mark:ce.has("Tab")};for(let gn in ht)tn[ht[gn]]=W.has(gn)||ce.has(gn);me&&(tn.skim=!0),tn.gun=W.has("KeyH")||ce.has("KeyH")||W.has("MouseGun")||ce.has("MouseGun");for(let gn of["Digit3","Digit1","Digit2","Space","KeyR","KeyT","KeyC"])tn[ht[gn]]=ce.has(gn);if(ce.clear(),!C.respawn&&Je&&Le&&(ge.h=Xe(L.h+Je*.31)),C.respawn||t0(ge,L,tn,C,At),C.respawn)L.time+=At;else{let gn=z.clearance(L);for(let Mt of C.ships){if(!Mt.hp)continue;let Ln=Mt===C.ships[2],hi=L.x-Mt.x,Ti=L.z-Mt.z;if(Math.abs(hi)+Math.abs(Ti)>520)continue;let Sa=Math.abs(hi*Math.cos(Mt.h)+Ti*Math.sin(Mt.h)),Ht=Math.abs(hi*Math.sin(Mt.h)-Ti*Math.cos(Mt.h));gn=Math.max(gn,(Ln?75:41)-Math.max(0,Sa-(Ln?47:19),Ht-(Ln?181:82))*.87)}L.wind=-C.side*Kn[C.mode].wind,wd(L,tn,At,gn,U(L)),z.step(L,At,de<.65)}let es=C.respawn;Il(C,L,tn,At,U,ue),!es&&C.respawn&&(me=!1,ve=null,Fe=0,Ae(),W.clear(),ce.clear(),ze=!1,ge=ar()),es&&!C.respawn&&(L.time=C.time,fe=L.h,Ee=we=I=v=0,z.reset(),Ae())}C.endless&&(Re.sync(C),tt.update(C)),C.over&&(ke(!1),ze=!1)}if((le||_t&&!In&&!document.hidden)&&(De>0&&De<.4&&k.push(De),k.length>=30)){let Be=J.observe(k);G=Math.round(Be.fps),D||(de=Be.quality);let At="\u673A\u4F53 "+n.width+"\xD7"+n.height+"\u3000\u6D77\u9762 "+H.width+"\xD7"+H.height+"\u3000\u4E91\u5C42 "+B.width+" px";ne("#quality").title=At+" \xB7 \u6309 I \u67E5\u770B\u6027\u80FD",ne("#perf").hidden||(ne("#perf").textContent=At+`
\u5E27\u65F6 P95  `+Be.p95.toFixed(1)+" ms\u3000\u7ED8\u5236 "+i.info.render.calls+" \u6B21"),k=[],ne("#quality").textContent=["\u81EA\u52A8","\u6D41\u7545","\u7CBE\u7EC6"][D]+" "+G+" FPS"}(ye||le)&&(mn(le||_t&&!In?Math.min(.1,De||.016):0),ye=!1),requestAnimationFrame(Jt)}function cn(){return JSON.parse(JSON.stringify(C))}Ye(),ie(),location.hash==="#test"&&(window.testFlight=()=>({...L,audio:Z.status(),zoom:Fe,returning:me,fov:o.fov,keyboard:X,layoutMode:st,cinema:_t,watching:We?.course!=null,tuning:be.tuning,guide:ge,battle:cn(),cover:K,drops:z.particles.length,hits:z.hits,quality:de,running:le,farWidth:H.width,cloudWidth:B.width,calls:i.info.render.calls,triangles:i.info.render.triangles})),mn(0),ne("#loading").hidden=!0,requestAnimationFrame(Jt)}SM().catch(n=>{console.error(n),ne("#loading").textContent="\u65E0\u6CD5\u52A0\u8F7D\u8BD5\u98DE\u3002\u8BF7\u68C0\u67E5 WebGL2 \u786C\u4EF6\u52A0\u901F\u548C\u8D44\u6E90\u6587\u4EF6\u3002"});})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
