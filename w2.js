// =====================
// 데이터
// =====================


let gold = 0;


// 광산

let mineGold = 0;

let mineMax = 100;

let mineLevel = 1;



// 광부

let minerCount = 1;

let minerPower = 1;



// 클릭 채굴

let clickPower = 1;

let pickaxeLevel = 1;



// 운반기

let collectorCount = 0;

let collectorPower = 5;



// 바구니

let basketLevel = 1;

let basketSize = 10;



// 무기

let weaponLevel = 0;

// 숫자 보기
let displayGold = 0;
let displayMineGold = 0;




// =====================
// HTML 연결
// =====================


const goldText =
document.getElementById("gold");


const mineGoldText =
document.getElementById("mineGold");


const mineMaxText =
document.getElementById("mineMax");


const minerText =
document.getElementById("minerCount");


const collectorText =
document.getElementById("collectorCount");


const basketText =
document.getElementById("basketSize");


const clickPowerText =
document.getElementById("clickPower");


const weaponText =
document.getElementById("weapon");


const result =
document.getElementById("result");




// =====================
// 자동 시스템
// =====================


setInterval(()=>{


// 광부 생산

let production =
minerCount *
minerPower *
mineLevel;


mineGold += production;



if(mineGold > mineMax)

mineGold = mineMax;




// 자동 운반

let collect =
collectorCount *
collectorPower;



collect =
Math.min(
collect,
mineGold
);



mineGold -= collect;

gold += collect;



update();



},1000);



function collectGold(){

    let amount = Math.min(
        basketSize,
        mineGold
    );


    if(amount <= 0){

        result.innerHTML =
        "광산에 골드가 없습니다.";

        return;
    }


    mineGold -= amount;

    gold += amount;
    pop(goldText);

    result.innerHTML =
    "🪣 "+amount+"G 획득";


    update();

}

// pop
function pop(element){

    element.classList.remove("pop");

    void element.offsetWidth;

    element.classList.add("pop");
}

// 숫자 애니메이션
function animateNumber(element, start, end, duration = 300) {

    const startTime = performance.now();

    function frame(currentTime) {

        const progress = Math.min((currentTime - startTime) / duration, 1);

        const value = Math.floor(start + (end - start) * progress);

        element.textContent = value.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(frame);
        }
    }

    requestAnimationFrame(frame);
}

// =====================
// 클릭 채굴
// =====================


function clickMine(){


if(mineGold >= mineMax){

result.innerHTML =
"광산 저장소가 가득 찼습니다.";

return;

}



mineGold += clickPower;



if(mineGold > mineMax)

mineGold = mineMax;



result.innerHTML =
"⛏ "+clickPower+"G 채굴";


update();


}






// =====================
// 광부 고용
// =====================


function hireMiner(){


let cost =
minerCount*100;



if(gold < cost){

result.innerHTML =
"골드 부족";

return;

}


gold -= cost;

minerCount++;


result.innerHTML =
"👷 광부 증가";


update();


}







// =====================
// 자동 운반기
// =====================


function buyCollector(){


let cost =
(collectorCount+1)*500;



if(gold < cost){

result.innerHTML =
"골드 부족";

return;

}


gold-=cost;


collectorCount++;


result.innerHTML =
"🚚 운반기 구매";


update();


}







// =====================
// 곡괭이 강화
// =====================


function upgradePickaxe(){


let cost =
pickaxeLevel*150;



if(gold < cost){

result.innerHTML =
"골드 부족";

return;

}


gold-=cost;


pickaxeLevel++;

clickPower+=2;


result.innerHTML =
"⛏ 곡괭이 강화";


update();


}







// =====================
// 바구니
// =====================


function upgradeBasket(){


let cost =
basketLevel*200;



if(gold < cost){

result.innerHTML =
"골드 부족";

return;

}


gold-=cost;


basketLevel++;

basketSize+=10;


update();


}







// =====================
// 광산
// =====================


function upgradeMine(){


let cost =
mineLevel*600;



if(gold < cost){

result.innerHTML =
"골드 부족";

return;

}


gold-=cost;


mineLevel++;

mineMax+=100;


update();


}







// =====================
// 무기 강화
// =====================


function upgradeWeapon(){


if(gold<500){

result.innerHTML =
"골드 부족";

return;

}


gold-=500;



if(Math.random()<0.7){


weaponLevel++;

result.innerHTML =
"🎉 강화 성공";


}else{


weaponLevel =
Math.max(
0,
weaponLevel-1
);


result.innerHTML =
"💥 강화 실패";

}


update();


}






// =====================
// 화면 갱신
// =====================


function update(){


    animateNumber(goldText, displayGold, gold);
    
    displayGold = gold;

    animateNumber(mineGoldText, displayMineGold, mineGold);
    displayMineGold = mineGold;

    mineMaxText.textContent = mineMax.toLocaleString();

    minerText.textContent = minerCount;
    collectorText.textContent = collectorCount;
    basketText.textContent = basketSize;
    clickPowerText.textContent = clickPower;

    weaponText.textContent = "+" + weaponLevel + " 검";


}



update();