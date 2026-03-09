let gameFinished = false;

const correctOrder = [
"foto1.jpeg",
"foto2.jpeg",
"foto3.jpeg",
"foto4.jpeg",
"foto5.jpeg",
"foto6.jpeg"
];

const timeline = document.getElementById("timeline");
const pool = document.getElementById("pool");
const bar = document.getElementById("bar");
const slideshow = document.getElementById("slideshow");
const message = document.getElementById("message");
const text = document.getElementById("text");
const music = document.getElementById("music");

music.volume = 0.4;

/* START BUTTON */

function startGame(){

document.getElementById("startScreen").style.display="none";
document.getElementById("gameScreen").style.display="block";

music.play();

}

/* CREATE EMPTY SLOTS */

for(let i=0;i<6;i++){

let slot = document.createElement("div");
slot.className="slot";

timeline.appendChild(slot);

}

/* SHUFFLE PHOTOS */

let shuffled=[...correctOrder].sort(()=>Math.random()-0.5);

/* CREATE PHOTO CARDS */

shuffled.forEach(img=>{

let div=document.createElement("div");

div.className="card";
div.style.backgroundImage=`url(${img})`;
div.dataset.id=img;

pool.appendChild(div);

});

/* ENABLE DRAG */

new Sortable(timeline,{
group:'shared',
animation:200,

onAdd:checkOrder,
onUpdate:checkOrder,
onSort:checkOrder

});

new Sortable(pool,{
group:'shared',
animation:200
});

/* CHECK ORDER */

function checkOrder(){

let cards = timeline.querySelectorAll(".card");

let correct = 0;

cards.forEach((card,i)=>{

if(card.dataset.id === correctOrder[i]){
correct++;
}

});

bar.style.width=(correct/6*100)+"%";

/* finish immediately when correct */

if(cards.length === 6 && correct === 6){

setTimeout(()=>{
finish();
},300);

}

}

/* FINISH */

function finish(){

if(gameFinished) return;

gameFinished = true;

document.getElementById("gameScreen").style.display="none";

startSlideshow();

confetti();

}

/* SLIDESHOW */

function startSlideshow(){

let slide=document.createElement("div");
slide.className="slide";

slideshow.appendChild(slide);

slideshow.style.display="flex";

let i=0;

function show(){

slide.style.backgroundImage=`url(${correctOrder[i]})`;

i++;

if(i<correctOrder.length){

setTimeout(show,1500);

}else{

showMessage();

}

}

show();

}

/* MESSAGE */

function showMessage(){

slideshow.style.display="none";

message.style.display="block";

let msg="Nurr makasih banyak udah support gua dan bersedia buat lanjut PSDM lagi (jujur gw pd banget waktu itu lu pasti mau jadi kadept wkwk). Kayak yang orang-orang bilang, psdm tahun ini berhasil show up dan kerasa banget produktifnya. Gw bangga banget beberapa bayangan gw bisa kalian realisasiin. Tentu peran lu di sini penting banget dalam perjalanan PSDM di gumaa. Jangan sampe nyesel lu udah membersamai gua dan akasha phivana selama setahun ke belakang, semoga lu mendapatkan banyak hal dari situ. Maaf banget selama ini gua masih kurang monitoringnya, komunikasi dan keputusan yang gw buat cukup lama jadinya agak menghambat. Tapi segini yang gw bisa, gw bersyukur banget bisa berproses dan menyelesaikan amanah ini tentunya dengan peran lu juga. Semangat buat perjalanan lu selanjutnyaa semoga komunikasi kita tetap terjaga yeah see you on top!!!";

let i=0;

/* reset text supaya tidak dobel */

text.innerHTML="";

function typing(){

if(i < msg.length){

text.innerHTML += msg.charAt(i);

i++;

setTimeout(typing,40);

}

}

typing();

}

/* CONFETTI */

function confetti(){

for(let i=0;i<120;i++){

let conf=document.createElement("div");

conf.style.position="fixed";
conf.style.width="8px";
conf.style.height="8px";
conf.style.background="#ff8fa3";
conf.style.top=Math.random()*window.innerHeight+"px";
conf.style.left=Math.random()*window.innerWidth+"px";

document.body.appendChild(conf);

setTimeout(()=>{

conf.remove();

},2000);

}

}