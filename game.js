try {
const [T,{RoundedBoxGeometry}]=await Promise.all([import('./lib/three.module.js'),import('./lib/RoundedBoxGeometry.js')])
const art={sky:'./sky.png',map:'./map.png',music:'./night.mp3'}
const names=['大傀','老傀','小葵'], colors=['#ff9271','#c2acff','#ffd55e']
const areas=['钟楼大学','霓虹中枢','奶茶果树','甜啦啦旧街','灯塔港']
const geo=[[24,30],[77,30],[50,53],[22,77],[78,77]]
// A named role can intercept a crisis with either of their orders or a new project.
const crises=[
 // district, hero, broadcast, extra conversions, food, pressure, wildlife
 [0,2,'无限点名',8,0,0,0],
 [4,1,'海堤决口',0,-5,0,0],
 [2,0,'猎手围树',0,0,0,-10],
 [3,1,'外卖无人机失控',0,0,12,0],
 [1,2,'强制微笑令',11,0,0,0],
 [0,0,'食堂征用',0,-6,0,0],
 [2,2,'彩虹花枯萎',0,0,5,-12],
 [4,0,'末班渡轮停航',9,-3,0,0],
 [1,1,'全城同频',5,0,14,0]
]
function crisis(s){
 if(s.day===1)return null
 let [zone,hero,title,risk,food,q,bears]=crises[(s.day-2)%crises.length]
 let cost=[risk?'至多 '+risk+' 人额外傀化':'',food?'口粮 '+food:'',q?'傀素 +'+q:'',bears?'熊群 '+bears:''].filter(Boolean).join('，')
 return {zone,hero,title,risk,food,q,bears,cost}
}
const sites=[
 ['无人点名','用录音替所有人答到。此后每晚留住 1 人，不受操纵。',2,1],
 ['拆除总线','拔掉城市的提词器。全岛每区每晚少 1 人傀化。',1,3],
 ['彩虹花圃','把花蜜留给熊群。每晚多生 4 只，傀素涨幅减 2。',3,1],
 ['重开茶店','每晚得 2 口粮，引走猎熊的傀群。傀素每晚额外 +6。',0,1],
 ['海上粮仓','点亮盐雾里的浮标。每晚有 2 份口粮靠岸。',1,2]
]
const prologue=[
 '我们三个从前都在这间寝室住过。第四张床上是谁，没人记得了。',
 '老傀把整栋楼的闹钟调慢了一分钟。那一分钟，没有人听见起床号。',
 '大傀从旧西装里摸出三张电影票。「世界末日嘛，穿正式一点。」',
 '「我以前叫什么？」小葵问。电脑打出了一串学号。',
 '窗外有人撑着伞，跟着没电的红绿灯走了一整夜。',
 '吨的床打印了一张体检单。姓名一栏是空的，紧急联系人写着我们仨。',
 '有人把旧街的招牌翻了个面。玻璃背后写着，今天想喝什么都可以。',
 '世界奥秘算出了每个人明天要说的话。大傀往键盘上倒了半杯茶。',
 '小葵第一次没等别人点头，就把花盆挪到了最喜欢的窗台。',
 '倒计时只剩最后一格。吨从被子里伸出一只手，关掉了自己的自动闹钟。'
]
const stories={
 2:['第四份晚饭','床每天都多做一份饭。大傀悄悄跟着送餐的小轮子，发现它停在一间锁死的自习室前。里面还有人，正等着下课铃。',['砸掉铃，送饭进去','口粮 −2 · 6 只傀找回自我',s=>{s.food-=2;restore(s,0,6)},2],['把饭留给明天','口粮 +2 · 傀素 +4',s=>{s.food+=2;s.q+=4}]],
 4:['合飞实验','小葵把一根线系在大傀的手腕上。「我一个人飞不动……你愿不愿意，陪我去云上撒一次种子？」',['飞到云上去','吨素 −2 · 熊群 +10',s=>{s.ton-=2;s.bears+=10},0,2],['把线接上广播塔','所有傀都听得见我们了。傀素 +9 · 口粮 +4',s=>{s.q+=9;s.food+=4}]],
 6:['吨的梦话','「不要替我睡觉。」这是吨第一次说话。老傀认定这是排异故障，伸手就要按复位键。',['让它做完这个梦','吨素 +3 · 傀素 +3',s=>{s.ton+=3;s.q+=3}],['复位，清除梦境','傀素 −12 · 失去一段关于吨的记忆',s=>{s.q-=12;s.reset=true}]],
 8:['最后一单','旧街的打印机吐出一张两年前的小票。备注栏里有四个名字，和一句话，毕业别走散了。小葵轻声念了一遍。',['把名字念给全城听','每区最多唤回 4 人 · 傀素 +6',s=>{areas.forEach((_,i)=>restore(s,i,4));s.q+=6}],['把小票交给老傀封存','吨素 +4 · 傀素 −6',s=>{s.ton+=4;s.q-=6}]]
}
const endings=[
 ['人间，照常缺席','最后一滴吨素被挤出大气层。地球碎成一颗颗透明的珍珠。黑暗里，仍有一台小票机沙沙作响。每一张都写着，和昨天一样。'],
 ['空床位','这一夜，床把最后一碗水分成四杯。没人有力气再按下开机键。后来，候鸟在键盘上垒了巢。'],
 ['全勤','最后一个人也学会了服从。再也没有迟到，再也没有争吵。操场上响起整齐的脚步声。老傀说，这回终于安静了。'],
 ['没有人替我点头','那天早晨，钟楼没有响。有人起得很早，有人睡到中午。小葵把一张空白志愿表折成飞机，飞过重新开花的树。地球慢慢回到了原来的轨道。'],
 ['第四位室友','两种微粒在吨的被子上排成一条首尾相衔的鱼。床终于问了一句，你想吃什么？吨想了很久。窗外四只杯子，第一次装着不一样的东西。'],
 ['寂静花期','地球暂时活了下来。每到春天，三位傀祖就轮流爬上树梢，用棉签给彩虹花授粉。再也没有一团小小的黑影来偷吃花蜜。'],
 ['永夜茶会','天始终没有亮。大傀把门板卸下来做成长桌，街上的傀排着队坐下。第一千杯茶倒好时，他忘了自己为什么要救世界。'],
 ['写给下一届','潮水停在宿舍楼下。人和傀各自点灯，彼此还不太习惯。你在电脑上留下一句给新生的话，遇到替你决定一切的人，记得先问为什么。']
]
function fresh(free=false){return {v:1,free,day:1,hero:0,q:46,ton:4,food:8,bears:36,ap:2,bed:false,taken:[],used:[],record:[],journal:[],people:[40,35,10,16,24],kui:[8,22,9,19,7],built:[],guard:[],end:null,event:null,report:null,reset:false}}
function sum(a){return a.reduce((x,y)=>x+y,0)}
function clamp(x,l,h){return Math.min(h,Math.max(l,x))}
function restore(s,i,n){n=Math.min(s.kui[i],n);s.people[i]+=n;s.kui[i]-=n;return n}
function convert(s,i,n){n=Math.min(s.people[i],n);s.people[i]-=n;s.kui[i]+=n;return n}
function clean(s){s.bears=clamp(s.bears,0,99);s.q=clamp(s.q,0,100)
 if(s.q>=100)s.end=0;else if(!sum(s.people))s.end=2}
function log(s,t){s.journal.unshift('第 '+s.day+' 夜　'+t);s.journal.length=Math.min(60,s.journal.length)}
function options(s,i){
 let p=s.people[i],k=s.kui[i],a=sites[i],n=Math.min(8,k)
 let list=[
 [['假面舞会','「今夜，谁都不必扮演自己。」阻止本区常规傀化，搜得 3 口粮。',0,0,()=>{s.guard.push(i);s.food+=3}],
 ['狂欢巡游','「跟紧我的舞步！」傀素 +13，至多 8 人变傀，换 4 吨素。',0,0,()=>{convert(s,i,8);s.q+=13;s.ton+=4}]],
 [['高空排异','「误差可以接受。」傀素 −17，代价是本区至多 3 人变傀。',0,2,()=>{s.q-=17;convert(s,i,3)}],
 ['放逐傀群','「只需要舍弃一小部分。」永久放逐本区 '+n+' 只傀，傀素 −'+n+'，吨素 +1。',0,0,()=>{s.kui[i]-=n;s.q-=n;s.ton++},!k]],
 [['轻声点名','「或许……你还记得这个名字？」唤醒本区 '+n+' 人，傀素 −5。',2,0,()=>{restore(s,i,8);s.q-=5},!k],
 ['编一顶花冠','「给我一点时间就好。」熊群 +6，吨素 +2。',1,0,()=>{s.bears+=6;s.ton+=2}]]
 ][s.hero]
 return [...list,[a[0],a[1],a[2],a[3],()=>s.built.push(i),s.built.includes(i)]]
}
function order(s,i,j){
 if(s.end!=null||s.event||s.report||!s.ap||s.used.includes(i))return false
 let [title,,f,t,run,off]=options(s,i)[j];if(off||s.food<f||s.ton<t)return false
 let danger=crisis(s)
 if(danger&&danger.zone===i&&danger.hero===s.hero){s.averted=true;log(s,'解除危机 · '+danger.title)}
 s.ap--;s.food-=f;s.ton-=t;s.used.push(i);run();log(s,names[s.hero]+' · '+areas[i]+' · '+title);clean(s);return true
}
function forecast(s){
 const has=i=>s.built.includes(i),night=s.day
 let risk=s.people.map((p,i)=>s.guard.includes(i)?0:Math.min(p,Math.max(0,1+(i===1?2:0)+(s.kui[i]>=17?1:0)+(night>5?1:0)-(has(1)?1:0)-(i===0&&has(0)?1:0))))
 let flow=s.kui.map((k,i)=>i===(has(3)?3:2)?0:Math.min(k,1+Math.floor(k/8)))
 let hunt=s.bears&&!has(3)?Math.min(s.bears,Math.ceil((s.kui[2]+sum(flow)+risk[2])/10)):0
 let bears=clamp(s.bears+(has(2)?4:0)-hunt,0,99)-s.bears
 let c=s.averted?null:crisis(s)
 if(c){
 risk[c.zone]=Math.min(s.people[c.zone],risk[c.zone]+c.risk)
 bears=Math.max(-s.bears,bears+c.bears)
 }
 let cold=s.q<20
 return {risk,flow,hunt,bears,cold,food:-2+(has(4)?2:0)+(has(3)?2:0)+(c?.food||0)-(cold?2:0),q:4+Math.ceil(sum(risk)/3)+(has(3)?6:Math.ceil(hunt/2))-(has(2)?2:0)+(s.bears+bears===0?5:0)+(c?.q||0),target:has(3)?3:2}
}
function advance(s){
 if(s.end!=null||s.event||s.report)return
 let f=forecast(s),n=s.day
 if(crisis(s)&&!s.averted)log(s,crisis(s).title+' · 未能阻止')
 s.food+=f.food;s.bears+=f.bears;s.q+=f.q
 f.risk.forEach((v,i)=>{convert(s,i,v);s.kui[i]-=f.flow[i];s.kui[f.target]+=f.flow[i]})
 s.report={...f,n};log(s,'傀化 '+sum(f.risk)+' 人，傀素 +'+f.q+'，'+sum(f.flow)+' 只傀奔向'+areas[f.target])
 clean(s)
 if(s.food<0){s.food=0;if(s.end==null)s.end=1}
 if(s.end==null&&n>=10&&!s.free){
 s.end=!s.bears?5:s.q>=75?6:sum(s.people)>=100&&s.q<=40&&s.bears>=15?3:Math.abs(s.q-50)<=10&&!s.reset&&s.ton>=4?4:7}
 if(s.end!=null)return
 s.day++;s.ap=2;s.used=[];s.guard=[];s.taken=[];s.bed=false;s.averted=false
 if(stories[n])s.event=n
}
function answer(s,j){
 if(!s.event||s.report||s.end!=null)return false
 let a=stories[s.event][2+j];if(s.food<(a[3]||0)||s.ton<(a[4]||0))return false
 log(s,stories[s.event][0]+' · '+a[0]);a[2](s);s.event=null;clean(s);return true
}
const care=[['喝水 · 冷凝','汲取 3 单位吨素',s=>s.ton+=3],['做饭 · 分享','得到 3 份口粮',s=>s.food+=3],['排异 · 中和','消耗 1 吨素，傀素 −9',s=>{s.q-=9;s.ton--}],['睡觉 · 共梦','本夜额外获得 1 次指令',s=>s.ap++]]
function tend(s,i){if(s.bed||i===2&&!s.ton)return false;s.bed=true;care[i][2](s);log(s,'吨 · '+care[i][0]);clean(s);return true}
const drops=[['彩虹花蜜','吨素 +2',s=>s.ton+=2],['野生麦穗','口粮 +3',s=>s.food+=3],['蜜绒兽','护送归巢 · 熊群 +5',s=>s.bears+=5],['高枝奶茶果','口粮 +3 · 吨素 +1',s=>{s.food+=3;s.ton++}],['遗失的名牌','在傀最多的地区唤醒至多 5 人',s=>restore(s,s.kui.indexOf(Math.max(...s.kui)),5)],['鲜酿奶茶','口粮 +5 · 傀素 +8',s=>{s.food+=5;s.q+=8}]]
function take(s,i){if(s.taken.length>=3||s.taken.includes(i))return false;s.taken.push(i);drops[i][2](s);log(s,'树下 · '+drops[i][0]);clean(s);return true}

const PI=Math.PI,TAU=2*PI,vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
let seed=233
function rng(){seed=seed*16807%2147483647;return seed/2147483647}
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
document.body.prepend(renderer.domElement)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.1,90)
scene.background=new T.Color(0x241c38)
const mats={}, geos={}
function paint(c){
 if(typeof c!='string')return c
 return mats[c]??=(c.startsWith('!')?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.78}))
}
function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function group(p,...a){return put(p,new T.Group(),...a)}
function mesh(p,g,c,x,y,z){return put(p,new T.Mesh(g,paint(c)),x,y,z)}
function box(p,x,y,z,w,h,d,c,r=0){
 if(r)return mesh(p,geos[[w,h,d,r]]??=new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z)
 let o=mesh(p,geos.box??=new T.BoxGeometry(),c,x,y,z);o.scale.set(w,h,d);return o
}
function ball(p,x,y,z,w,h,d,c,l=20){let o=mesh(p,geos['b'+l]??=new T.SphereGeometry(1,l,Math.round(l*.72)),c,x,y,z);o.scale.set(w,h,d);return o}
function cyl(p,x,y,z,r,h,c,b=r,l=24){let o=mesh(p,geos['c'+[b/r,l]]??=new T.CylinderGeometry(1,b/r,1,l),c,x,y,z);o.scale.set(r,h,r);return o}
function hoop(p,x,y,z,r,t,c,flat=false){let o=mesh(p,geos['t'+[r,t]]??=new T.TorusGeometry(r,t,7,56),c,x,y,z);if(flat)o.rotation.x=PI/2;return o}
function bar(p,a,b,r,c,r2=r){let v=vec(...b).sub(vec(...a)),q=vec(...a).addScaledVector(v,.5),o=cyl(p,q.x,q.y,q.z,r,v.length(),c,r2,9);o.quaternion.setFromUnitVectors(vec(0,1,0),v.normalize());return o}
function canvasTex(draw,n=512){
 let a=document.createElement('canvas');a.width=a.height=n;draw(a.getContext('2d'),n)
 let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
const radial=canvasTex((c,n)=>{let a=n/2,g=c.createRadialGradient(a,a,0,a,a,a);for(let [x,y] of [[0,1],[.25,.71],[.5,.32],[.8,.06],[1,0]])g.addColorStop(x,'rgba(255,255,255,'+y+')');c.fillStyle=g;c.fillRect(0,0,n,n)},128)
function texMat(map,props={}){return new T.MeshBasicMaterial({map,...props})}
function plane(p,x,y,z,w,h,m,flat=false){let o=mesh(p,geos.plane??=new T.PlaneGeometry(),m,x,y,z);o.scale.set(w,h,1);if(flat)o.rotation.x=-PI/2;return o}
function shadow(p,x,y,z,w,d,opacity=.76,color='#21132b'){return plane(p,x,y,z,w,d,texMat(radial,{transparent:true,color,opacity,depthWrite:false}),true)}
function halo(p,x,y,z,d,c,o=.6){let a=put(p,new T.Sprite(new T.SpriteMaterial({map:radial,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending})),x,y,z);a.scale.set(d,d,1);return a}
function lamp(p,x,y,z,c,int,dist){return put(p,new T.PointLight(c,int,dist,1.6),x,y,z)}
// Bake fixed opaque pieces to two draws, retaining smooth vertex normals and colours.
function batch(root){
 root.updateWorldMatrix(true,true)
 let inv=root.matrixWorld.clone().invert(),sets=[[],[]]
 root.traverse(o=>{if(o.isMesh&&!o.material.map&&!o.material.transparent)sets[+!!o.material.isMeshBasicMaterial].push(o)})
 sets.forEach((list,k)=>{
 if(!list.length)return
 let count=list.reduce((s,o)=>s+o.geometry.attributes.position.count,0),pos=new Float32Array(count*3),norm=new Float32Array(count*3),col=new Float32Array(count*3),idx=[],i=0,v=vec()
 for(let o of list){
 let m=inv.clone().multiply(o.matrixWorld),nm=new T.Matrix3().getNormalMatrix(m),g=o.geometry,a=g.attributes
 if(g.index){for(let j of g.index.array)idx.push(i+j)}else for(let j=0;j<a.position.count;j++)idx.push(i+j)
 for(let j=0;j<a.position.count;j++,i++){
 v.fromBufferAttribute(a.position,j).applyMatrix4(m).toArray(pos,i*3)
 v.fromBufferAttribute(a.normal,j).applyNormalMatrix(nm).toArray(norm,i*3)
 o.material.color.toArray(col,i*3)}
 o.removeFromParent()
 }
 let g=new T.BufferGeometry()
 for(let [key,arr] of Object.entries({position:pos,normal:norm,color:col}))g.setAttribute(key,new T.BufferAttribute(arr,3))
 g.setIndex(idx);mesh(root,g,k?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,roughness:.82}),0,0,0)
 })
}
const ink='#2d253e',gold='#ffbd4a',cream='#fff0c9',light='!#fff4bc',cyan='!#86ffff',dark='#261d3b'
function star(p,x,y,z,r,c,spikes=4){
 let s=new T.Shape();for(let i=0;i<spikes*2;i++){let a=PI*i/spikes,w=i%2?r*.43:r;s[i?'lineTo':'moveTo'](w*Math.sin(a),w*Math.cos(a))}s.closePath()
 return mesh(p,new T.ExtrudeGeometry(s,{depth:r*.15,bevelThickness:r*.05,bevelSize:r*.05,bevelSegments:1}),c,x,y,z)
}
function blossom(p,x,y,z,r,multi=false){
 let a=group(p,x,y,z)
 for(let j=0;j<8;j++){let t=TAU*j/8;ball(a,r*.7*Math.cos(t),r*.7*Math.sin(t),0,r*.48,r*.25,r*.18,multi?['#ec5371','#fc9046','#ffdf65','#87df6b','#5affd5','#53baff','#9f81ee','#fe90d4'][j]:'#ffb71a',10).rotation.z=t}
 ball(a,0,0,.16*r,r*.52,r*.52,r*.28,multi?light:'#944130',16)
 return a
}
function doll(p,i){
 let a=group(p),body=group(a),head=group(body,0,1.11,0),legs=[],arms=[]
 const fur=['#30263b','#413754','#393049'][i],cape=['#e84435','#7956ce','#24b595'][i],trim=['#ff9736','#b2acff','#ffcc4d'][i]
 ball(body,0,.54,0,.405,.48,.34,fur)
 ball(body,0,.51,.25,.275,.29,.112,cape)
 for(let v of [-1,1]){
 let leg=group(body,v*.208,.32,0);legs.push(leg);ball(leg,0,-.145,.04,.16,.195,.19,fur)
 let arm=group(body,v*.36,.67,0);arms.push(arm);ball(arm,v*.086,-.13,.016,.124,.218,.135,fur).rotation.z=v*.48
 ball(arm,v*.07,-.075,.012,.137,.135,.145,cape)
 ball(head,v*.455,.36,-.02,.205,.206,.153,fur)
 ball(head,v*.459,.376,.06,.135,.137,.085,trim)
 }
 // Lower half of the mask is stitched, one eye is a luminous button.
 ball(head,0,0,0,.612,.524,.502,fur,32)
 for(let v of [-1,1]){
 ball(head,v*.217,.022,.457,.112,.136,.046,'#19142b')
 if(v===-1){
 hoop(head,-.217,.022,.50,.112,.018,trim)
 for(let s of [-1,1])bar(head,[-.275,.023+s*.058,.512],[-.159,.023-s*.058,.512],.018,light)
 }else ball(head,.217,.02,.495,.054,.09,.023,light)
 ball(head,v*.352,-.1,.405,.068,.028,.02,'#e37873').rotation.y=v*.66
 for(let j=0;j<3;j++)bar(head,[v*(.055+j*.06),-.15+j*.013,.479-j*.008],[v*(.07+j*.06),-.207+j*.015,.47-j*.009],.009,'#dbad8d')
 }
 ball(head,0,-.084,.51,.055,.034,.032,gold)
 bar(head,[-.185,-.153,.464],[0,-.187,.48],.012,'#dd9882')
 bar(head,[.185,-.153,.464],[0,-.187,.48],.012,'#dd9882')
 cyl(body,0,.51,-.12,.32,.59,cape,.56).scale.z=.115
 ball(body,0,.72,.017,.513,.145,.445,cape)
 star(body,0,.655,.465,.105,light)
 if(i===0){
 for(let s of [-1,1]){let tail=ball(body,s*.455,.53,-.21,.18,.455,.105,cape);tail.rotation.z=.6*s}
 cyl(head,0,.512,0,.25,.165,gold,.19,10)
 for(let j=0;j<6;j++){
 let x=Math.sin(j*PI/3)*.213,z=Math.cos(j*PI/3)*.213
 cyl(head,x,.64,z,.016,.183,gold,.115,5);ball(head,x,.737,z,.039,.04,.04,light)
 }
 ball(head,0,.557,.237,.055,.066,.035,'#ff5342')
 }else if(i===1){
 hoop(head,0,.76,0,.4,.025,light,true).rotation.y=.2
 let moon=mesh(head,new T.TorusGeometry(.169,.049,8,32,PI*1.5),gold,0,.48,.32);moon.rotation.z=PI*.75
 star(head,.075,.521,.35,.078,light)
 for(let s of [-1,1]){
 for(let j=0;j<3;j++)ball(body,s*(.61+j*.067),.54+j*.133,-.12,.12,.33,.10,j==2?'#f3e4ff':'#b8a7ff').rotation.z=-s*(.92-j*.12)
 bar(head,[s*.536,.27,.14],[s*.569,.023,.24],.011,gold);star(head,s*.57,0,.24,.07,light)
 }
 }else{
 blossom(head,-.393,.38,.258,.243);ball(head,-.17,.476,.13,.18,.081,.09,'#68df82').rotation.z=.5
 for(let s of [-1,1])ball(body,s*.18,.65,.398,.165,.096,.059,gold).rotation.z=s*.4
 }
 batch(head);for(let l of [...legs,...arms])batch(l)
 a.userData={body,head,arms,legs,scale:[1.06,.88,.77][i]};a.scale.setScalar(a.userData.scale)
 return a
}
function pet(p,x,y,z,ton=false){
 let a=group(p,x,y,z),f=ton?'#fff0db':'#30263f'
 ball(a,0,0,0,.53,.425,.43,f)
 for(let v of [-1,1]){
 ball(a,v*.33,.329,0,.096,ton?.135:.241,.096,ton?'#ffa2a3':'#62466a').rotation.z=-v*.35
 ball(a,v*.18,.02,.405,.038,.055,.025,ton?ink:light)
 ball(a,v*.284,-.062,.353,.072,.039,.029,'#ff858a')
 ball(a,v*.4,-.24,.197,.124,.115,.12,f)
 }
 ball(a,0,-.05,.431,.045,.027,.021,ton?'#a54e54':'#ff9e45')
 if(!ton){blossom(a,.32,.277,.198,.13,true);for(let v of [-1,1])ball(a,.46*v,.14,-.156,.25,.115,.11,'#60d3bf').rotation.z=v*.55}
 return a
}



const room=group(scene),house=group(room),world=group(scene)
const timber='#753e40',honey='#b86940',rail='#493453',bookColors=['#b24a55','#e7a355','#478693','#67567e','#96b181','#df8858']
const sky=await new T.TextureLoader().loadAsync(art.sky);sky.colorSpace=T.SRGBColorSpace
const skyMat=texMat(sky)
put(scene,new T.HemisphereLight('#ffebff','#ef98ab',1.52))
put(scene,new T.DirectionalLight('#ffe5bb',1.84),-4,8,5)
put(scene,new T.DirectionalLight('#ff9a62',2.1),1,5,-6)
function rug(){
 return canvasTex((c,n)=>{
 let R=n*.49;c.translate(n/2,n/2)
 function ring(r,t,color){c.beginPath();c.arc(0,0,R*r,0,TAU);c.lineWidth=t;c.strokeStyle=color;c.stroke()}
 c.fillStyle='#254362';c.beginPath();c.arc(0,0,R,0,TAU);c.fill()
 for(let [r,w,col] of [[.979,14,'#965748'],[.95,6,'#ffce87'],[.86,76,'#34637a'],[.925,4,'#eaa15c'],[.78,5,'#ffca71'],[.745,6,'#ad5746'],[.53,4,'#e29765'],[.38,2,'#ffdf93'],[.21,5,'#f7c374']])ring(r,w,col)
 function petals(num,r,w,h,col){for(let i=0;i<num;i++){
 c.rotate(TAU/num);c.beginPath();c.moveTo(0,r-h);c.lineTo(w,r);c.lineTo(0,r+h);c.lineTo(-w,r);c.closePath();c.fillStyle=col;c.fill()}}
 petals(48,R*.85,16,28,'#edba74');petals(24,R*.64,8,13,'#edaa68')
 petals(8,R*.48,38,130,'#d88852');petals(8,R*.48,30,113,'#34637a')
 petals(12,R*.26,17,55,'#f1bf77');ring(.126,61,'#d99261')
 for(let i=0;i<65000;i++){c.fillStyle=rng()<.5?'#ffefd327':'#230e2630';let x=rng()*n-n/2,y=rng()*n-n/2;if(x*x+y*y<R*R)c.fillRect(x,y,3,2)}
 },1024)
}
function plant(p,x,y,z,s=1){
 let a=group(p,x,y,z);a.scale.setScalar(s);cyl(a,0,.25,0,.33,.5,'#c45b42',.24);cyl(a,0,.5,0,.363,.09,'#ffa86d')
 for(let i=0;i<11;i++){let b=group(a,0,.52,0);b.rotation.y=i*2.4;let j=.31+rng()*.38;ball(b,j*.48,.19+rng()*.24,0,.16,j,.065,['#258574','#4eb272','#77be6a','#21726d'][i%4],10).rotation.z=-.25-i*.098}
}
function books(p,x,y,z,num,s=1){
 for(let i=0;i<num;i++){
 let h=(.38+.32*rng())*s,w=(.105+rng()*.12)*s
 x+=w/2
 box(p,x,y+h/2,z,w,h,.345*s,bookColors[Math.floor(rng()*6)])
 box(p,x,y+h*.8,z+.176*s,w*.9,.032,.014,'#ffce88')
 x+=w*.5+.017*s}
}
function lantern(p,x,y,z,s){
 let a=group(p,x,y,z);a.scale.setScalar(s)
 cyl(a,0,.04,0,.22,.08,rail);cyl(a,0,.29,0,.186,.45,'!#ffce69')
 cyl(a,0,.58,0,.09,.169,rail,.26);hoop(a,0,.734,0,.092,.023,gold)
 for(let d of [-1,1])cyl(a,.19*d,.289,.008,.022,.47,rail)
 halo(a,0,.3,.145,1.72,'#ff932d',.72);lamp(a,0,.42,.19,'#ff9035',1.9,2.95)
}
function vine(p,x,y,z,len){
 for(let i=1;i<=len;i++){
 let s=i%2?1:-1
 bar(p,[x,y-.14*(i-1),z],[x,y-.14*i,z],.016,'#316355')
 ball(p,x+s*.087,y-i*.14,z+.033,.099,.161,.053,['#467e65','#5eaa76','#337862'][i%3],8).rotation.z=s*.72}
}
function sleeping(p,s,up){
 const a=group(p,5.49*s,up?3.07:.83,-.34)
 let tone=up?(s<0?'#bd4649':'#247887'):(s<0?'#476597':'#40b6b4'),trim=up?'#ffc566':'#9de8dc'
 box(a,0,-.125,0,2.63,.25,5.21,timber,.06)
 box(a,0,.13,0,2.5,.31,5.08,cream,.13)
 box(a,0,.32,-1.8,1.78,.31,.865,'#ffe4bf',.15)
 box(a,0,.33,.553,2.54,.32,3.946,tone,.126)
 box(a,0,.455,-1.195,2.56,.2,.46,trim,.097)
 for(let j=0;j<2;j++)box(a,0,.49,1.58+j*.196,2.35,.022,.066,trim)
 if(up){
 for(let t of [-1,1]){
 bar(a,[t*1.26,1,2.49],[t*1.26,.06,2.49],.049,rail)
 for(let h of [.65,.975])bar(a,[-1.26,h,2.49],[1.26,h,2.49],.047,rail)
 }
 for(let t of [-2.48,-.93,.7])bar(a,[-s*1.28,.02,t],[-s*1.28,.955,t],.05,rail)
 for(let h of [.64,.96])bar(a,[-s*1.28,h,-2.48],[-s*1.28,h,.7],.047,rail)
 vine(a,-s*1.28,.96,.63,7)
 }
}
function dorm(){
 const a=house
 box(a,0,-.22,0,17,.36,12,dark)
 for(let i=0;i<20;i++){
 let z=-4.87+.565*i
 for(let j=-2;j<3;j++){
 box(a,j*4.32+(i%3-1)*1.41,-.054,z,4.31,.1,.555,['#a75e43','#ad6446','#995343','#a2604d','#b06d51'][Math.floor(rng()*5)])
 for(let k=0;k<5;k++)box(a,j*4.32+(i%3-1)*1.41+rng()*3-1.5,.0002,z+rng()*.5-.25,.23+rng(),.001,.01,'#905140')
 }}
 plane(a,0,.012,.86,6.9,6.9,texMat(rug(),{transparent:true,depthWrite:false}),true)
 box(a,0,.61,-4.88,16,1.22,.24,'#483554')
 plane(a,0,3.77,-5.03,11.2,5.6,skyMat)
 for(let s of [-1,1]){
 box(a,s*6.31,3.6,-4.96,2.54,7.6,.25,'#614565')
 box(a,s*7.19,3,0,.23,8,12,'#4d3c61')
 for(let x of [5,3.54,1.93])box(a,x*s,3.8,-4.76,x===5?.21:.093,5.5,.19,timber)
 for(let k=0;k<5;k++){
 let q=box(a,(4.52+k*.28)*s,4.05,-4.51,.4,5.2,.414,k%2?'#563969':'#814057',.18)
 q.rotation.z=-s*.128}
 box(a,s*4.98,2.48,-4.41,1.4,.19,.61,gold,.07)
 plant(a,3.63*s,1.37,-4.18,.89)
 for(let up of [false,true])sleeping(a,s,up)
 for(let x of [4.18,6.8])for(let z of [-2.97,2.28]){
 box(a,s*x,2.08,z,.17,4.16,.17,rail,.052)
 ball(a,s*x,4.19,z,.114,.109,.114,gold)
 box(a,s*x,3.04,z,.225,.143,.222,gold,.027)
 }
 for(let z of [1.26,2.16])bar(a,[s*3.87,.03,z],[s*4.16,3.3,z],.067,'#633645')
 for(let y=.389;y<3.13;y+=.47)bar(a,[s*(3.86+.088*y),y,1.26],[s*(3.86+.088*y),y,2.16],.059,honey)
 shadow(a,s*5.35,.018,0,6,8,.93)
 // Study shelves, a stack of letters and a lamp under the loft.
 let b=group(a,5.52*s,0,2.721)
 box(b,0,.659,0,2.52,1.32,.75,timber,.04)
 box(b,0,.69,.38,2.39,1.106,.018,dark)
 for(let j of [0,1]){box(b,0,.127+j*.564,.28,2.38,.067,.47,honey);books(b,-1.15,.16+j*.564,.38,14,.78)}
 box(b,0,1.36,0,2.75,.14,.996,honey,.046)
 plant(b,-.782*s,1.43,0,.786);lantern(b,.158*s,1.43,0,1.03)
 books(b,.5,1.43,-.01,3,.94)
 plant(a,5.7*s,0,4.29,1.95)
 shadow(a,s*5,.023,4,5,4)
 for(let k=0;k<4;k++)vine(a,s*(4.38+k*.49),3,2.37,3+Math.floor(rng()*5))
 let l=group(a,s*3.52,0,-3.21)
 box(l,0,.515,0,1.62,1.03,1.23,timber,.06);box(l,0,1.03,0,1.72,.093,1.33,honey)
 if(s<0)books(l,-.74,1.08,.13,6)
 else plant(l,.44,1.09,0,.674)
 lantern(l,s*-.43,1.08,.12,1.24)
 for(let y of [.27,.731]){
 box(l,0,y,.631,1.44,.36,.06,honey,.03);ball(l,0,y,.713,.074,.074,.06,gold)}
 }
 for(let y of [1.29,5.79,6.44])box(a,0,y,-4.71,10.2,.143,.25,timber)
 box(a,0,1.238,-4.524,10.49,.158,.849,honey)
 for(let i=-20;i<=20;i++){
 let x=i*.337,y=5.993-.83*Math.abs(Math.sin(PI*x/6.74)),z=-3.3+.076*x*x
 if(i<20){let nx=x+.337;bar(a,[x,y,z],[nx,5.993-.83*Math.abs(Math.sin(PI*nx/6.74)),-3.3+.076*nx*nx],.019,rail)}
 if(i%2===0){cyl(a,x,y-.071,z,.026,.143,rail);ball(a,x,y-.175,z,.093,.125,.093,light);halo(a,x,y-.16,z,.923,'#ff9733',.71)}
 }
 // Quantum terminal
 let d=group(a,0,0,-3.31)
 shadow(d,0,.023,0,7,3)
 box(d,0,.99,0,4.51,.234,1.62,honey,.081)
 for(let v of [-1,1]){
 box(d,v*1.78,.45,0,.8,.9,1.29,rail,.09)
 for(let j=0;j<3;j++)box(d,v*1.78,.32+j*.169,.654,.48,.049,.032,j===0?cyan:dark)
 box(d,v*1.512,1.546,.106,.827,.843,.352,ink,.081).rotation.z=-.07*v
 for(let k=0;k<5;k++)box(d,v*1.51,1.78-k*.106,.295,.22+rng()*.39,.023,.014,k%2?cyan:'!#429dc1')
 }
 box(d,0,1.623,-.184,2.34,1.151,.348,ink,.12)
 box(d,0,1.623,.005,2.115,.965,.066,'#063949',.03)
 for(let j=0;j<19;j++){
 let x=(j-9)*.103
 box(d,x,1.613,.044,.033,.072+rng()*.641,.02,'!#28999f')}
 box(d,0,1.162,.566,1.49,.065,.438,rail,.026)
 for(let x=-5;x<=5;x++)for(let i=0;i<3;i++)box(d,x*.124,1.202,.44+i*.13,.092,.022,.086,i===0?cyan:'#6ba4bc')
 lamp(d,0,2.02,1.16,'#21e7ff',4,4.28)
 halo(d,0,2,.85,3,'#26ffff',.45)
 // Ton's autonomous bed, tucked beneath the east bunk.
 let b=group(a,4.43,0,-.343)
 for(let h of [.658,.791])box(b,0,h,0,2.258,.119,2.95,h===.658?ink:cyan,.05)
 box(b,0,.931,0,2.23,.31,2.86,'#87c8c3',.144)
 box(b,0,1.134,-.595,1.996,.35,1.368,cream,.163)
 box(b,0,1.222,.665,2.115,.454,1.369,'#2098a9',.19)
 box(b,0,1.395,.136,2.124,.21,.47,'#95efdf',.092)
 for(let v of [-1,1])bar(b,[v*1,.84,-1.25],[v*1,2.32,-1.25],.065,rail)
 box(b,0,2.08,-1.234,1.98,.439,.137,ink,.048)
 for(let j=-3;j<=3;j++)box(b,j*.22,2.08,-1.143,.115,.088+.22*rng(),.04,cyan)
 lamp(b,-.76,1.92,.15,'#4bfff0',1.5,2.92)
 // Supplies at the foot of the west bunk
 let t=group(a,-3.748,0,-.39)
 box(t,0,.44,0,1.3,.88,1.571,honey,.092)
 for(let h of [.132,.745])box(t,0,h,0,1.338,.107,1.584,timber)
 plant(t,-.041,.88,-.214,1.06)
 blossom(t,.21,1.853,-.093,.304,true)
 lantern(t,.376,.88,.517,.86)
 batch(a)
}
dorm()
const ton=pet(room,4.136,1.602,-.721,true);ton.rotation.y=-.61;ton.rotation.x=-.34
const orb=group(room,0,2.13,-2.98)
mesh(orb,new T.OctahedronGeometry(.359),cyan,0,0,0)
for(let i=0;i<3;i++){let o=hoop(orb,0,0,0,.566,.015,'!#68faff');o.rotation.set(.54,i*1.06,i)}
halo(orb,0,0,0,1.5,'#6effff')


const fieldSpots=[[-4,.85],[-1.92,-1.85],[3.34,1.2],[-4.25,-2.36],[5.02,-2.12],[.79,-.78]]
let fieldLoaded=false,harvest=[],hunters=[],grace=0,chimes=0,thread
function landscape(){
 let a=group(world)
 plane(a,0,3.71,-7.2,26,10,skyMat)
 box(a,0,-.28,0,19,.54,11.5,'#347271',.23)
 for(let j=0;j<70;j++){
 let x=17*rng()-8.5,z=rng()*10-5
 ball(a,x,0,z,.28+.52*rng(),.031,.18+.37*rng(),['#468469','#426478','#529475','#638779'][j%4],9)
 }
 for(let i=0;i<95;i++){
 let x=rng()*17-8.5,z=rng()*10-5
 if(Math.abs(x)>6||z<-3.6||z>4.2){
 ball(a,x,0,z,.75,.16+.56*rng(),.66,i%2?'#2d6264':'#225369',12)
 for(let j=0;j<4;j++)blossom(a,x+rng()-.5,.28+rng()*.51,z+rng()-.5,.1+rng()*.13,true).rotation.x=-.46
 }else if(i%3===0)for(let sign of [1,-1])ball(a,x+.04*sign,.081,z,.055,.175,.044,'#99bf76',8).rotation.z=-sign*.53
 }
 for(let i=-1;i<=1;i+=2){
 let b=group(a,7.15*i,0,-3.77)
 for(let j=0;j<5;j++){
 let x=(j-2)*.59
 bar(b,[x*1.8,.03,1.4+rng()],[.1,2.6,0],.61,'#773851',.23)
 bar(b,[0,2.12,0],[x*2.6,5.45,0],.19,'#843855',.72)
 for(let k=0;k<4;k++)ball(b,x*2.76+rng(),5.245+rng(),rng(),1.43,.811,1.38,['#a54077','#e76785','#7d3268','#fc926c'][k],10)
 }
 cyl(b,0,1.45,0,.78,2.9,'#5a3453',1.12,10)
 for(let j=0;j<6;j++){let x=-i*(.43+j*.655),y=3.51+rng()*1.63;bar(b,[x,5.63,0],[x,y,0],.014,gold)
 ball(b,x,y,0,.16,.224,.16,'!#ffb94f');halo(b,x,y,.16,1.28,'#ff7b12')}
 for(let z of [-2.26,.5,2.94])lantern(a,i*6.26,.44,z,1.1)
 }
 batch(a)
 fieldSpots.forEach(([x,z],i)=>{
 let o=group(world,x,0,z),b=group(o)
 shadow(o,0,.048,0,1.68,1.15)
 if(i===0){cyl(b,0,.41,0,.043,.82,'#559749');blossom(b,0,.891,0,.464,true)}
 if(i===1){for(let j=-2;j<=2;j++){let f=group(b);f.rotation.z=-j*.24
 cyl(f,0,.394,0,.022,.79,gold)
 for(let k=0;k<4;k++)ball(f,k%2?.06:-.06,.732+k*.112,0,.073,.131,.081,'#ffc149',10).rotation.z=k%2?-.47:.47}}
 if(i===2)pet(b,0,.448,0)
 if(i===3){ball(b,0,2.141,0,.435,.523,.435,'!#ffad28');ball(b,.119,2.625,0,.271,.092,.128,'#64c969').rotation.z=.5;halo(b,0,2.126,.335,1.85,'#ff873c');star(b,0,2.202,.441,.149,light)}
 if(i===4){box(b,0,.556,0,.94,.673,.122,cream,.056);box(b,0,.761,.069,.875,.137,.02,'#dc565d')
 ball(b,-.216,.483,.072,.114,.131,.03,'#8b769a')
 for(let j=0;j<3;j++)box(b,.148,.54-j*.09,.072,.296,.027,.021,ink)}
 if(i===5){cyl(b,0,.49,0,.324,.857,'#eda35c',.22);cyl(b,0,.944,0,.361,.104,cream);cyl(b,.079,1.128,0,.046,.39,'#df5159').rotation.z=-.18
 for(let j=0;j<6;j++)ball(b,.225*Math.sin(j*PI/3),.201,.225*Math.cos(j*PI/3),.064,.066,.067,ink)}
 halo(b,0,.45,0,1.83,'#ffd862',.26);batch(b);harvest.push(o)
 })
 // Three common small puppets, one large puppet. A rare elder joins on certain nights.
 for(let i=0;i<5;i++){
 let type=i===4?1:i===3?0:2,a=doll(world,type);a.scale.setScalar([.69,.59,.484][type])
 let eye=group(a,0,1.16,.532);halo(eye,0,0,0,.97,'#ff352b',.98)
 for(let d of [-1,1])ball(eye,.22*d,0,0,.096,.071,.039,'!#ff4738')
 a.traverse(o=>{if(o.isMesh&&o.material.vertexColors){
 let attr=o.geometry.attributes.color
 for(let j=0;j<attr.count;j++)attr.setXYZ(j,...[attr.getX(j)*.86,attr.getY(j)*.26,attr.getZ(j)*.4])
 }})
 shadow(a,0,.061,0,1.94,1.44)
 hunters.push(a)
 }
 thread=bar(world,[0,0,0],[0,1,0],.024,'!#ff6161')
 fieldLoaded=true
}
function fieldLabels(){
 return fieldSpots.flatMap(([x,z],i)=>s.taken.includes(i)||s.taken.length>=3?[]:[['pick'+i,drops[i][0],i===3?'fly':'leaf',x,i===3?3.265:1.68,z,x,z]])
}
function travel(out){
 field=out;room.visible=!out;world.visible=out;target=null;keys={};flying=false
 if(out){
 if(!fieldLoaded)landscape()
 hunters.forEach((a,i)=>{a.visible=i<4||s.day%4===0
 a.position.set([-5,5,-2.75,-4.65,4][i],0,[-3,2,-3.6,-2.32,3][i])})
 harvest.forEach((a,i)=>a.visible=!s.taken.includes(i))
 grace=4;chimes=0;toast('每夜采集 3 次。避开红眼傀，飞行可躲过地面追逐。')
 }
 place();labels();drawHud();ping(423)
}
function gather(i){
 if(i===3&&!flying){toast('够不到果子。按空格升空，再点高枝奶茶果。');return}
 if(!take(s,i))return
 ping(965);save();harvest[i].visible=false;drawHud();labels()
 toast(drops[i][1]+(s.taken.length===3?'　背包已满，可回寝。':''))
 if(s.end!=null)show('finish')
}
function updateField(dt){
 grace-=dt
 harvest.forEach((a,i)=>{a.children[0].position.y=.077*Math.sin(timer*2.6+i)+.086})
 let p=chars[s.hero].position
 hunters.forEach((a,i)=>{
 if(!a.visible||!field)return
 let h=a.position,d=h.distanceTo(vec(p.x,h.y,p.z)),speed=(i===3?.7:1.05)+Math.min(.46,s.day*.043)
 let fly=i===4||(i===3||i===2)&&s.day%3===0
 if(i===2&&fly){h.copy(hunters[3].position);h.x+=h.x>0?-.99:.99}
 h.y=fly?1.34+.27*Math.sin(timer*3):.077*Math.abs(Math.sin(timer*8+i))
 if(grace>0||flying&&!fly){a.rotation.y=Math.sin(timer+i);return}
 let dx=p.x-h.x,dz=p.z-h.z
 a.rotation.y=Math.atan2(dx,dz)
 if(d>.04){h.x+=speed*dt*dx/d;h.z+=speed*dt*dz/d}
 if(d<.68){
 grace=2.8;chimes++;s.q+=3;clean(s);ping(152,.35);save();drawHud()
 if(chimes>=3||s.end!=null){travel(false);toast('被傀群包围，强制回寝。傀素 +3');if(s.end!=null)show('finish')}
 else toast('丝线缠身！傀素 +3　遭遇 '+chimes+' / 3')
 }
 })
 thread.visible=s.day%3===0
 if(thread.visible)tether(thread,hunters[2].position.clone().add(vec(0,.31,0)),hunters[3].position.clone().add(vec(0,.38,0)))
}

const $=id=>document.getElementById(id),hud=$('hud'),layer=$('layer'),markers=$('markers')
const paths={
 moon:'M17 2a10 10 0 1 0 4.9 14A9 9 0 0 1 17 2ZM8 7v5m-2.5-2.5h5M15 15v4m-2-2h4',
 q:'M12 2C9 6 5 10 5 15a7 7 0 1 0 14 0c0-5-4-9-7-13ZM9 13l6 5m0-5-6 5',
 ton:'M12 2q-10 1-10 10t10 10q10-1 10-10T12 2M12 2a5 5 0 0 1 0 10a5 5 0 0 0 0 10m0-15h.1m0 10h-.1',
 food:'M4 11c0-4 4-7 8-7s8 3 8 7m-18 0h20q-1 8-10 8T2 11m6 10h8M11 5q-3 3-2 5m5-5q-2 2-1 5',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 note:'M3 9h4l5-5v16l-5-5H3ZM16 9q3 3 0 6m3-10q6 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m0-6-6 6',
 menu:'M3 6h18M3 12h18M3 18h18',
 world:'M12 2 2 9l10 13L22 9ZM2 9h20M12 2 8 9l4 13 4-13Z',
 bed:'M3 6v14m18-9v9M3 16h18m-18-5h18m-15 0V7h5v4',
 leaf:'M4 20 16 8M6 18C-2 7 11 4 21 3c-2 11-4 19-15 15Z',
 fly:'M12 19C5 18 3 12 2 5q10 1 10 10Q12 6 22 5q-1 12-10 14ZM5 12l3 1m11-1-3 1',
 x:'M5 5l14 14M19 5 5 19',
 go:'M3 12h17m-7-7 7 7-7 7',
 back:'M20 12H4m7-7-7 7 7 7',
 next:'m6 4 8 8-8 8m12-16v16',
 person:'M8 7a4 4 0 1 1 8 0 4 4 0 1 1-8 0Zm-4 14c0-10 16-10 16 0',
 bear:'M5 9C-1 6 7 0 9 6h6c2-6 10 0 4 3 7 16-21 16-14 0ZM9 13h.1m6 0h.1M11 16h2',
 home:'M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7',
 save:'M5 3h12l4 4v14H3V3Zm2 0v6h9V3M7 21v-8h10v8'
}
function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
function btn(id,body,cls='btn',off=false,title=''){return '<button data-do="'+id+'" class="'+cls+'" '+(off?'disabled':'')+(title?' title="'+title+'" aria-label="'+title+'"':'')+'>'+body+'</button>'}
function round(id,k,title){return btn(id,ic(k),'round',false,title)}
function sign(n){return n>0?'+'+n:String(n)}
const saveKey='Kui.4.v1'
function read(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
let s=read(saveKey,fresh()),museum=read('kui.ends',[]),muted=read('kui.mute',false),modal='',selected=1,field=false,flying=false,toastTime,context,auto=true
function toast(t){clearTimeout(toastTime);$('toast').innerText=t;toastTime=setTimeout(()=>$('toast').innerText='',2800)}
function save(){
 if(s.end!=null&&!museum.includes(s.end))museum.push(s.end)
 try{localStorage.setItem(saveKey,JSON.stringify(s));localStorage.setItem('kui.ends',JSON.stringify(museum));localStorage.setItem('kui.mute',JSON.stringify(muted))}
 catch{if(auto)toast('浏览器禁止本地存档，请保持页面开启。');auto=false}
}
const music=document.createElement('audio')
music.src=art.music;music.loop=true;music.preload='auto';music.volume=.46
document.body.append(music)
let started=false
function score(e){
 if(e?.type==='pointerdown'||e?.type==='keydown')started=true
 if(muted||document.hidden)music.pause()
 else if(started&&music.paused)music.play().catch(()=>{})
}
document.addEventListener('pointerdown',score)
document.addEventListener('keydown',score)
document.addEventListener('visibilitychange',score)
// Short, synthesized UI and interaction sounds.
function ping(f=650,len=.17){
 if(muted||!window.AudioContext)return
 context??=new AudioContext();if(context.state==='suspended')context.resume()
 let a=context.createOscillator(),g=context.createGain(),t=context.currentTime
 a.type='sine';a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(f*1.12,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.065,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 a.connect(g).connect(context.destination);a.start();a.stop(t+len)
}
const portraits=names.map((n,i)=>{
 let a=new T.Scene(),c=new T.PerspectiveCamera(36,1,.1,10),m=doll(a,i)
 m.scale.setScalar(1);m.position.y=-1.08
 put(a,new T.HemisphereLight('#fff4ff','#ffe2ea',2))
 put(a,new T.DirectionalLight('#fff3cf',2.7),-3,4,5)
 c.position.set(0,.21,2.59);c.lookAt(0,0,0)
 renderer.setSize(160,160);renderer.setClearColor(0,0);renderer.render(a,c)
 return renderer.domElement.toDataURL()
})
function party(){return names.map((n,i)=>btn('role'+i,'<img src="'+portraits[i]+'"><i>'+(i+1)+'</i><span>'+n+'</span>','profile'+(s.hero===i?' active':''),false,n+' · '+['机智优雅，偶尔放纵','沉稳冷峻，不问人情','聪慧敏感，仍在寻找勇气'][i]).replace('<button','<button style="--tone:'+colors[i]+'"')).join('')}
function res(){return '<div class="res">'+[['q','傀素',s.q,'hot','累积到 100，地球毁灭'],['ton','吨素',s.ton,'mint','用于工程或中和傀素'],['food','口粮',s.food,'sun','每夜消耗 2 份']].map(([k,l,n,c,t])=>btn('stats','<span class="'+c+'">'+ic(k)+'</span><span>'+l+'</span><b>'+n+'</b>','',false,t)).join('')+'</div>'}
function drawHud(){
 hud.innerHTML='<div class="brand"><div class="medal">'+ic('moon')+'</div><div><h1>傀世界</h1><small>'+(field?'果树下':'傀舍')+' · 第'+s.day+'夜</small></div></div><div class="right">'+res()+'<div class="tools">'+round('help','book','生存手记')+round('mute',muted?'mute':'note',muted?'开启音效':'关闭音效')+round('menu','menu','游戏菜单')+'</div></div>'+
 '<div class="hint"><b>✦　'+(field?'采集物资　'+s.taken.length+' / 3':s.ap?'前往世界奥秘　'+s.ap+' 次指令':'指令已用尽，进入下一夜')+'</b><span><kbd>WASD</kbd> 移动　<kbd>E</kbd> 互动　或点击场景</span></div>'+
 '<div class="party">'+party()+'</div><div class="quick">'+btn('fly',ic('fly')+(flying?'降落':s.hero===1?'飞行':'合飞')+'<kbd>空格</kbd>','btn')+btn(field?'home':'night',field?ic('home')+'回寝':ic('next')+'下一夜','btn primary')+'</div>'
}

function closePanel(){hud.inert=false;markers.inert=false;modal='';layer.innerHTML='';keys={};target=null;drawHud();labels()}
const txt=(t,c='')=>'<p class="'+c+'">'+t+'</p>'
function panel(title,k,body,tag='',lock=false){
 return '<section class="sheet"><div class="between"><div class="row sun">'+ic(k)+'<h2>'+title+'</h2></div>'+(lock?'':round('close','x','关闭'))+'</div>'+(tag?txt(tag,'sub'):'')+body+'</section>'
}
function card(id,t,d,off=false,b=''){return btn(id,'<div class="between"><strong>'+t+'</strong>'+b+'</div>'+txt(d),'choice',off)}
function counts(){
 return '<div class="flags">'+ic('person')+'人类 '+sum(s.people)+'　'+ic('q')+'傀 '+sum(s.kui)+'　'+ic('bear')+'熊群 '+s.bears+'</div>'
}
function impact(f){
 return '<div class="forecast"><span>今夜预计</span><b class="hot">傀素 '+sign(f.q)+'</b><b>人类 '+sign(-sum(f.risk))+'</b><b>熊群 '+sign(f.bears)+'</b><b class="sun">口粮 '+sign(f.food)+'</b></div>'
}
function warning(){
 let c=crisis(s),t=''
 if(c)t=s.averted?'<span class="mint">✓ '+c.title+'　危机已解除</span>':
 '<span class="hot">'+c.title+' · '+c.cost+'</span><br>'+(s.used.includes(c.zone)||!s.ap?'已错过干预机会。':'由'+names[c.hero]+'在'+areas[c.zone]+'下达任一指令可阻止。')
 if(s.q<20)t+=(t?'<br>':'')+'傀素低于 20，寒潮额外消耗 2 口粮。'
 return t?'<div class="warning">'+t+'</div>':''
}
function mapUI(){
 let i=selected,f=forecast(s),done=s.used.includes(i)
 return '<section class="console"><div class="between top"><div class="row mint">'+ic('world')+'<h2>世界奥秘</h2><span class="sub">第 '+s.day+' 夜</span></div>'+res()+round('close','x','返回傀舍')+'</div><div class="boards">'+
 '<div class="leftmap">'+counts()+'<div class="atlas" style="background-image:url('+art.map+')">'+
 '<svg class="routes" viewBox="0 0 100 100" preserveAspectRatio="none">'+geo.map(([x,y],j)=>j===f.target||!f.flow[j]?'':'<path d="M'+x+' '+y+' Q50 38 '+geo[f.target].join(' ')+'"/>').join('')+'</svg>'+
 geo.map(([x,y],j)=>'<div style="left:'+x+'%;top:'+y+'%" class="node">'+btn('area'+j,(!s.averted&&crisis(s)?.zone===j?'⚠ ':'')+(s.built.includes(j)?'✦ ':'')+areas[j]+(s.used.includes(j)?' ✓':'')+'<small>人 '+s.people[j]+'　傀 '+s.kui[j]+'</small>','pin'+(j===i?' chosen':''))+'</div>').join('')+
 '</div>'+impact(f)+warning()+txt('今夜 '+sum(f.flow)+' 只傀将奔向'+areas[f.target]+'，'+(f.target===3?'茶店供应傀素，熊群暂时安全。':'预计捕食 '+f.hunt+' 只蜜绒兽。'),'sub')+'</div>'+
 '<aside><div class="between"><div class="tabs">'+party()+'</div><div class="sun">剩余 '+s.ap+' 次指令</div></div>'+
 '<div class="zone"><h2>'+areas[i]+'</h2><span class="sub">预计 '+f.risk[i]+' 人傀化</span></div>'+
 txt(!s.ap?'本夜指令已用尽。可照料吨或前往下一夜。':done?'本区已行动，请选择其他区域。':['「今夜的舞台，选在哪里？」','「人命与收益，都要计入。」','「如果一个一个喊他们的名字呢？」'][s.hero],'sub')+
 options(s,i).map(([t,d,food,ton,fn,block],j)=>{
 let off=food>s.food||ton>s.ton
 return card('order'+j,(j===2?'✦ ':'')+t,d,block||done||!s.ap||off,'<span class="cost">'+(block?j===2?'已建成':'区内无傀':off?'物资不足':(food?ic('food')+food+' ':'')+(ton?ic('ton')+ton:'')+(!food&&!ton?'免费':''))+'</span>')
 }).join('')+
 '<div class="between foot">'+btn('close',ic('back')+'回寝')+btn('night',ic('next')+'下一夜','btn primary')+'</div></aside></div></section>'
}
function show(id){
 clearTimeout(toastTime);$('toast').innerText=''
 hud.inert=true;markers.inert=true
 keys={};target=null;modal=s.end!=null?'finish':s.report?'report':s.event?'event':id
 let html='',f=forecast(s),n=s.day
 if(modal==='map')html=mapUI()
 if(modal==='bed')html=panel('吨的床','bed',txt('床头贴着一张纸条，「所有功能都能自动执行，但今天做什么，能不能先问问我？」')+care.map(([t,d],i)=>card('care'+i,t,d,s.bed||i===2&&!s.ton)).join('')+txt(s.bed?'本夜已运行。吨舒舒服服地翻了个身。':'每夜只运行一次。当前吨素 '+s.ton+'，口粮 '+s.food+'。','sun'),'生命维持系统　/　唯一住户　吨')
 if(modal==='night'){
 html=panel('度过第 '+n+' 夜','moon',txt(prologue[(n-1)%10])+impact(f)+warning()+txt((s.ap?'仍有 '+s.ap+' 次指令。':'')+(!s.bed?'吨的床本夜尚未运行。':'')+'未用机会不会保留。','sub')+
 txt(s.food+f.food<0?'口粮不足，继续将导致断粮。':s.q+f.q>=100?'傀素将达 100，地球将毁灭。':sum(s.people)<=sum(f.risk)?'继续将失去最后的人类。':'','hot')+
 '<div class="between foot">'+btn('cancel','再等等')+btn('advance',ic('moon')+(n===10&&!s.free?'迎接终局':'确认入夜'),'btn primary')+'</div>',s.free?'无尽沙盒':'十夜生存　/　还需度过 '+(11-n)+' 夜')
 }
 if(modal==='report'){
 f=s.report
 html=panel('第 '+f.n+' 夜的回声','moon',counts()+txt(sum(f.flow)+' 只傀循着香味走向'+areas[f.target]+'。'+(f.hunt?'树下少了 '+f.hunt+' 只蜜绒兽。':'远处的花丛安然无恙。'))+
 impact(f).replace('今夜预计','昨夜变化')+txt(prologue[(n-1)%10],'quote')+btn('continue',s.event?'有人敲门　→':'回到傀舍　→','btn primary full'),'第 '+n+' 夜　/　口粮 '+s.food+'　吨素 '+s.ton+'　傀素 '+s.q,true)
 }
 if(modal==='event'){
 let [t,d,...choices]=stories[s.event]
 html=panel(t,'book',txt(d)+choices.map(([t,d,fn,food,ton],i)=>card('story'+i,t,d,s.food<(food||0)||s.ton<(ton||0))).join(''),'傀舍来信　/　口粮 '+s.food+'　吨素 '+s.ton+'　傀素 '+s.q,true)
 }
 if(modal==='stats')html=panel('地球的余量','ton',counts()+impact(f)+txt('傀素 '+s.q+' / 100。到达 100 时地球毁灭。老傀可消耗吨素高空排异，吨的床也能直接中和。')+txt('每夜消耗 2 口粮，结算后低于 0 就会断粮。每区每夜只能行动一次。傀素低于 20 时，寒潮再消耗 2 口粮。')+txt('熊群归零后，每夜傀素额外 +5。若最后一名人类变成傀，世界将永远服从同一道命令。')+btn('close','知道了','btn primary full'))
 if(modal==='help')html=panel('生存手记','book',txt('在这座城，替别人做决定成了习惯。被操纵得太久，人就会忘记自己，慢慢变成傀。你是傀舍里尚有自我的三位傀祖。')+
 txt('第一夜　·　试试这样开始','sun')+txt('① 点「世界奥秘」，选霓虹中枢，拆除总线。按 3 切换小葵，去旧街轻声点名。')+txt('② 回寝后点「吨的床」补给。左边的花通往树下，每夜最多采集 3 次。按空格飞行，避开红眼傀。')+txt('③ 从第二夜起留意地图上的危机，先切换到指定傀祖再去该区行动。点「下一夜」查看消耗再确认。十夜后根据人类、熊群、傀素与吨的记忆结算。无尽沙盒可在菜单新开。')+
 txt('操纵与飞行','sun')+txt('点击地面或 WASD 移动，E 自动前往最近的物件，M 前往电脑，1 / 2 / 3 切换角色。老傀单飞，大傀和小葵合飞。树下被缠住 3 次会强制回寝。')+
 txt('傀群为什么追着茶香跑？','sun')+txt('本作的虚构末世里，甜啦啦的奶茶含有傀素。饮下后，傀眼中的正常就是人类眼中的癫狂。茶店停业后，它们改为捕食靠彩虹花蜜为生的蜜绒兽。小傀最常见，大傀较少，能独飞的老傀最稀有。')+
 txt('吨是世上唯一能产生吨素的生物，只能生活在床上。它与三位傀祖住在一起。那张床能替它喝水、做饭、排异、睡觉，却没学会替它做梦。')+
 txt('拯救路线　·　保住至少 100 人和 15 只蜜绒兽，结算时傀素不高于 40。傀素到 100、断粮或人类归零会提前结束。','mint')+btn('close','合上手记','btn primary full'),'第四张床　/　傀舍 404')
 if(modal==='menu')html=panel('傀舍 404','moon',txt(prologue[(s.day-1)%10],'quote')+card('journal','值夜记录','查看指令、遭遇与本夜变化')+card('museum','结局收藏　'+museum.length+' / 8','重开会保留已发现的结局')+card('restart','另开世界','十夜生存或无尽沙盒')+btn('close','继续游戏','btn primary full'),(s.free?'无尽沙盒':'十夜生存')+'　·　第 '+n+' 夜　·　'+(auto?'自动保存于本机':'自动存档不可用'))
 if(modal==='journal')html=panel('值夜记录','book',(s.journal.length?s.journal.map(t=>txt(t)).join(''):txt('还没人动过这本簿子。'))+btn('menu','返回菜单'))
 if(modal==='museum')html=panel('结局收藏','book',endings.map(([t,d],i)=>txt(museum.includes(i)?'✦　'+t+'　'+d:'◇　未发现的结局　0'+(i+1))).join('')+btn('menu','返回菜单'))
 if(modal==='restart')html=panel('另开世界','moon',txt('选择后会覆盖当前进度，保留结局收藏。','hot')+card('new','十夜生存','度过 10 个夜晚，追寻八种结局。')+card('free','无尽沙盒','取消第十夜终局。断粮、全员傀化和地球毁灭仍会结束游戏。'))
 if(modal==='finish'){
 let [t,d]=endings[s.end]
 html=panel(t,'moon','<div class="ending" style="background-image:url('+art.sky+')"></div>'+txt(d,'quote')+counts()+txt('最终傀素 '+s.q+'　·　吨素 '+s.ton+'　·　口粮 '+s.food+'　·　已发现 '+museum.length+' / 8','sub')+
 '<div class="between foot">'+btn('free','无尽沙盒')+btn('new','重回第一夜','btn primary')+'</div>','第 '+n+' 夜　 /　结局 0'+(s.end+1),true)
 }
 if(!html){closePanel();return}
 layer.innerHTML=html;layer.scrollTop=0
}
let previous=''
function escapeUI(){
 if(!modal){show('menu');return}
 if(['finish','report','event'].includes(modal))return
 if((modal==='stats'||modal==='night')&&previous==='map'){previous='';show('map');return}
 closePanel()
}
function dispatch(v){
 if(v==='close'||v==='cancel')return escapeUI()
 if(v==='mute'){muted=!muted;score();save();drawHud();ping(735);return}
 if(v==='home')return travel(false)
 if(v==='new'||v==='free'){
 s=fresh(v==='free');previous='';selected=1;save();travel(false);closePanel();return
 }
 if(v==='advance'){advance(s);previous='';save();travel(false);show('');return}
 if(v==='continue'){s.report=null;save();show('');return}
 if(v.startsWith('story')){if(answer(s,+v.slice(-1))){save();show('')}return}
 if(v.startsWith('area')){selected=+v.slice(-1);show('map');return}
 if(v.startsWith('order')){
 let j=+v.slice(-1),t=options(s,selected)[j][0]
 if(order(s,selected,j)){save();drawHud();show('map');if(s.end==null)toast(areas[selected]+' · '+t+'　已执行');ping(846)}
 return}
 if(v.startsWith('care')){
 let j=+v.slice(-1);if(tend(s,j)){save();drawHud();show('bed');toast(care[j][1]);ping(797)}
 return}
 if(v==='night'||v==='stats')previous=modal
 show(v)
}

const chars=names.map((_,i)=>doll(scene,i)),spots=names.map(()=>shadow(scene,0,.035,0,2.45,1.55,.98))
const ring=group(scene);hoop(ring,0,0,0,.786,.024,light,true);hoop(ring,0,0,0,.86,.012,'!#ffb433',true)
for(let i=0;i<4;i++)star(ring,.862*Math.cos(i*PI/2),0,.862*Math.sin(i*PI/2),.111,light).rotation.x=-PI/2
const compass=star(scene,0,0,0,.124,light)
const cord=bar(scene,[0,0,0],[0,1,0],.016,light)
const wings=group(scene)
for(let side of [-1,1])for(let k=0;k<4;k++){
 let feather=ball(wings,side*(.72+k*.118),.02+k*.127,0,.145,.42,.088,k%2?'#ffd67a':'#fff1b8')
 feather.rotation.z=-side*(1.22-k*.105)
}
function tether(thread,a,b){
 const v=b.clone().sub(a)
 thread.position.copy(a).addScaledVector(v,.5)
 thread.scale.y=v.length()
 thread.quaternion.setFromUnitVectors(vec(0,1,0),v.normalize())
}
const dustGeo=new T.BufferGeometry(),dustBuf=new Float32Array(125*3)
for(let i=0;i<dustBuf.length;i+=3){dustBuf[i]=(rng()-.5)*14;dustBuf[i+1]=rng()*6;dustBuf[i+2]=rng()*8-4}
dustGeo.setAttribute('position',new T.BufferAttribute(dustBuf,3))
const dust=put(scene,new T.Points(dustGeo,new T.PointsMaterial({size:.044,color:'#ffe19a',transparent:true,opacity:.82,blending:T.AdditiveBlending,depthWrite:false})))
let keys={},target=null,anchors=[],timer=0,prev=performance.now(),zoom=1
const start=[[-.13,1.608],[2.39,-.421],[-2.19,.206]]
function place(){
 chars.forEach((a,i)=>{let [x,z]=field?[[-1,2],[1,2.4],[0,3.2]][i]:start[i];a.position.set(x,0,z);a.rotation.y=-x*.15})
}
function resize(){
 let r=innerWidth/innerHeight
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(3100000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight);camera.aspect=r
 camera.fov=2*Math.atan(.345*Math.max(1,Math.min(1.37,1.69/r))/zoom)*180/PI;camera.updateProjectionMatrix()
}
function labels(){
 anchors=field?fieldLabels():[
 ['terminal','世界奥秘','world',0,2.99,-3.06,0,-1.89],
 ['garden','奶茶果树','leaf',-3.48,2.44,-.52,-2.56,-.77],
 ['ton','吨的床','bed',3.91,2.34,-.5,2.79,-.55]]
 markers.innerHTML=anchors.map(([id,l,k])=>btn(id,ic(k)+l,'link'+(id==='terminal'?' main':''))).join('')
}
function focusHero(i){
 if(i===s.hero)return
 if(flying){flying=false;splitPair()}
 s.hero=i;target=null;save();drawHud();if(modal==='map')show('map')
 else toast(names[i]+'　'+['「要不，今晚干点漂亮的坏事？」','「先计算代价，再谈感情。」','「我……也可以试着叫醒他们。」'][i])
}
function splitPair(){
 if(s.hero===1)return
 let a=chars[s.hero],b=chars[2-s.hero];b.position.copy(a.position)
 b.position.x+=a.position.x>0?-1.17:1.17
}
function flight(){
 if(modal)return
 flying=!flying
 if(!flying)splitPair()
 if(flying)toast(s.hero===1?'老傀展开月翼，独自升空。':'大傀与小葵牵起丝线，一同升空。')
 drawHud();ping(flying?780:330)
}
function walkTo(id){
 let a=anchors.find(t=>t[0]===id);if(!a)return
 target={id,x:a[6],z:a[7]}
}
function near(){
 let p=chars[s.hero].position,best=Infinity,hit
 for(let [id,,,,,,x,z] of anchors){
 let d=Math.hypot(x-p.x,z-p.z);if(d<best){hit=id;best=d}}
 if(hit)walkTo(hit)
}
function interact(id){
 if(id==='terminal')show('map')
 else if(id==='ton')show('bed')
 else if(id==='garden')travel(true)
 else gather(Number(id.slice(4)))
}
function move(dt){
 const a=chars[s.hero],p=a.position,down=(x,y)=>keys[x]||keys[y]?1:0
 let x=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),z=down('KeyS','ArrowDown')-down('KeyW','ArrowUp')
 if(x||z)target=null
 let step=(flying?5.87:3.85)*dt
 if(target){x=target.x-p.x;z=target.z-p.z}
 let dist=Math.hypot(x,z)
 if(target&&dist<=Math.max(.066,step)){
 let id=target.id;target=null;if(id)interact(id);return false
 }
 if(!dist)return false
 let yaw=Math.atan2(x,z)
 a.rotation.y+=Math.atan2(Math.sin(yaw-a.rotation.y),Math.cos(yaw-a.rotation.y))*Math.min(1,dt*18)
 let u=p.x+x/dist*step,v=p.z+z/dist*step
 if(field){p.x=clamp(u,-6,6);p.z=clamp(v,-3.4,3.8)}
 else {p.x=clamp(u,-2.99,2.91);p.z=clamp(v,-1.913,3.643)}
 return true
}
function frame(now){
 requestAnimationFrame(frame)
 let dt=Math.min(.056,(now-prev)/1000);prev=now
 if(modal)return
 timer+=dt
 let m=!modal&&move(dt),lead=chars[s.hero],p=lead.position
 let camX=clamp(p.x*.14,-.34,.34)
 if(camera.aspect<1.24)camX=p.x*(camera.aspect<.8?.86:.57)
 camera.position.set(camX,field?7.8:6.6,field?13.36:12)
 camera.lookAt(camX,field?1.12:1.41,0)
 camera.updateMatrixWorld()
 for(let i=0;i<3;i++){
 let a=chars[i],u=a.userData,walk=i===s.hero&&m,paired=flying&&s.hero!==1&&i!==1
 if(paired&&i!==s.hero){a.position.x=p.x+(p.x>0?-1:1)*1.54;a.position.z=p.z-.21;a.rotation.y=lead.rotation.y}
 let y=paired?(i===0?1.09:1.74):i===1?(s.hero===1&&flying?1.81:.49):0
 a.position.y+=(y-a.position.y)*Math.min(1,dt*9)
 let phase=timer*2.56+i*1.6,bob=Math.sin(phase)
 u.body.position.y=y?bob*.061:walk?.115*Math.abs(Math.sin(timer*11)):.02*bob
 u.head.rotation.z=.038*Math.sin(phase*.68);u.head.rotation.x=-.155+.023*bob
 u.legs.forEach((l,j)=>{let dir=j===1?1:-1;l.rotation.x=dir*(walk&&!flying?.62*Math.sin(timer*11):.07);u.arms[j].rotation.x=-l.rotation.x;u.arms[j].rotation.z=dir*(y?1+bob*.13:.1+bob*.11)})
 if(!walk&&(!paired||i===s.hero))a.rotation.y+=(-a.position.x*.1-a.rotation.y)*Math.min(1,dt*4)
 spots[i].position.set(a.position.x,.034,a.position.z);spots[i].renderOrder=1;spots[i].visible=!paired||i===0
 }
 ring.position.set(p.x,.054,p.z);ring.rotation.y=timer*.41
 cord.visible=wings.visible=flying&&s.hero!==1
 if(cord.visible){
 tether(cord,chars[0].position.clone().add(vec(0,.65,0)),chars[2].position.clone().add(vec(0,.54,0)))
 wings.position.copy(chars[0].position).add(vec(0,.65,-.23))
 wings.rotation.y=chars[0].rotation.y;wings.scale.y=1+Math.sin(timer*9)*.43
 }
 compass.position.set(p.x,p.y+[2.345,2.237,1.675][s.hero]+.063*Math.sin(timer*3),p.z)
 skyMat.color.set(s.q>=75?'#ff9787':s.q<20?'#9bbaff':'#ffffff');orb.rotation.y=timer;orb.position.y=2.12+.096*Math.sin(timer*2)
 ton.scale.y=1+.052*Math.sin(timer*2.1)
 dust.rotation.y=.044*timer;dust.position.y=.135*Math.sin(timer*.85)
 if(field&&!modal)updateField(dt)
 anchors.forEach((a,i)=>{
 let v=vec(a[3],a[4],a[5]).project(camera)
 let b=markers.children[i];if(!b)return
 if(camera.aspect<.93){
 b.style.left=(16.7+i%3*33.3)+'%';b.style.top=(159+Math.floor(i/3)*42)+'px'
 }else{
 b.style.left=clamp((1+v.x)*50,7,93)+'%';b.style.top=((1-v.y)*50)+'%'
 }
 })
 renderer.render(scene,camera)
}
const ray=new T.Raycaster()
renderer.domElement.addEventListener('pointerdown',e=>{
 if(modal)return
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera)
 for(let [i,o] of chars.entries())if(ray.intersectObject(o).length&&i!==s.hero&&!flying){focusHero(i);return}
 let p=vec();if(!ray.ray.intersectPlane(new T.Plane(vec(0,1,0),0),p))return
 if(!field&&p.z<-2.1&&Math.abs(p.x)<2.64)return walkTo('terminal')
 if(!field&&p.x>3&&p.z<1.54)return walkTo('ton')
 if(!field&&p.x<-3&&p.z<1.54)return walkTo('garden')
 target={x:clamp(p.x,field?-6:-2.99,field?6:2.91),z:clamp(p.z,field?-3.4:-1.913,field?3.8:3.643)}
})
window.addEventListener('resize',resize)
window.addEventListener('blur',()=>{keys={};target=null})
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return
 if(e.code==='Escape'){escapeUI();return}
 if(/^Digit[123]$/.test(e.code)&&(!modal||modal==='map')){focusHero(+e.key-1);return}
 if(modal)return
 keys[e.code]=true
 if(e.code==='Space'){e.preventDefault();flight()}
 if(e.code==='KeyE')near()
 if(e.code==='KeyM'&&!field)walkTo('terminal')
 if(e.code==='KeyH')show('help')
})
window.addEventListener('keyup',e=>delete keys[e.code])
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b||b.disabled)return
 b.blur();let v=b.dataset.do
 if(v!=='mute')ping(490)
 if(anchors.some(a=>a[0]===v))walkTo(v)
 else if(v.startsWith('role'))focusHero(+v.slice(-1))
 else if(v==='fly')flight()
 else dispatch(v)
})
place();resize();drawHud();labels();frame(performance.now());$('loading').style.display='none'
if(s.end!=null||s.report||s.event)show('')




}catch(err){console.error(err);document.querySelector('#loading').textContent='场景未能启动，请用开启图形加速的新版 Edge 或 Chrome 打开。'+err.message}
