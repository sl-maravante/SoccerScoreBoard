let homePointsText= document.getElementById("home-points-text")
let awayPointsText= document.getElementById("away-points-text")
let pointCounterHome=0;
let pointCounterAway=0;

function add1PointsToHome(){
  pointCounterHome+=1;
  homePointsText.textContent=pointCounterHome
  highLightScore()
}

function add2PointsToHome(){
  pointCounterHome+=2
  homePointsText.textContent=pointCounterHome
  highLightScore()
}

function add3PointsToHome(){
  pointCounterHome+=3
  homePointsText.textContent=pointCounterHome
  highLightScore()
}


function add1PointsToAway(){
  pointCounterAway+=1
  awayPointsText.textContent=pointCounterAway
    homePointsText.textContent=pointCounterHome
    highLightScore()
}


function add2PointsToAway(){
  pointCounterAway+=2
  awayPointsText.textContent=pointCounterAway
  highLightScore()
}


function add3PointsToAway(){
  pointCounterAway+=3
  awayPointsText.textContent=pointCounterAway
  highLightScore()
}

function newGame(){
  pointCounterAway=0;
  pointCounterHome=0;
  awayPointsText.textContent=pointCounterAway
  homePointsText.textContent=pointCounterHome
  homePointsText.classList.remove('highlighted')
 awayPointsText.classList.remove('highlighted')
}

function highLightScore(){

  if (Number(homePointsText.textContent)>Number(awayPointsText.textContent)){
homePointsText.classList.add('highlighted')
awayPointsText.classList.remove('highlighted')
}
  else{
  awayPointsText.classList.add('highlighted')  
  homePointsText.classList.remove('highlighted')
  }

  console.log(typeof(homePointsText.textContent))
}