const groups={

"ア行":["ア","イ","ウ","エ","オ"],
"カ行":["カ","キ","ク","ケ","コ"],
"サ行":["サ","シ","ス","セ","ソ"],
"タ行":["タ","チ","ツ","テ","ト"],
"ナ行":["ナ","ニ","ヌ","ネ","ノ"],
"ハ行":["ハ","ヒ","フ","ヘ","ホ"],
"マ行":["マ","ミ","ム","メ","モ"],
"ヤ行":["ヤ","ユ","ヨ"],
"ラ行":["ラ","リ","ル","レ","ロ"],
"ワ行":["ワ","ヲ","ン"]

};

groups["ぜんぶ"]=Object.values(groups).flat();

let list=groups["ア行"];

let answer="";
let score=0;

const left=document.getElementById("left");
const right=document.getElementById("right");
const result=document.getElementById("result");
const message=document.getElementById("message");
const scoreText=document.getElementById("score");

function speak(text){

const ut=new SpeechSynthesisUtterance(text);

ut.lang="ja-JP";

speechSynthesis.cancel();
speechSynthesis.speak(ut);

}

function randomQuestion(){

result.textContent="";

answer=list[Math.floor(Math.random()*list.length)];

let wrong;

do{

wrong=list[Math.floor(Math.random()*list.length)];

}while(wrong===answer);

let arr=[answer,wrong];

if(Math.random()<0.5){

arr.reverse();

}

left.textContent=arr[0];
right.textContent=arr[1];

message.textContent="";

setTimeout(()=>{

speak(answer+"わどっち？");

},500);

}

function check(btn){

if(btn.textContent===answer){

result.textContent="⭕";

score++;

scoreText.textContent=score+" / 10";

speak("せいかい");

if(score>=10){

message.textContent="10こできたね！😄";
return;
}

setTimeout(randomQuestion,1200);

}else{

result.textContent="❌";

speak("もういちど");

}

}

left.onclick=()=>check(left);
right.onclick=()=>check(right);

const area=document.getElementById("groups");

Object.keys(groups).forEach(name=>{

const b=document.createElement("button");

b.textContent=name;

b.onclick=()=>{

list=groups[name];

score=0;

scoreText.textContent="0 / 10";

randomQuestion();

};

area.appendChild(b);

});

randomQuestion();
