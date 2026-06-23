let homePointsText= document.getElementById("home-points-text")
let awayPointsText= document.getElementById("away-points-text")
let pointCounterHome=0;
let pointCounterAway=0;

let totalSeconds = 0;
        const display = document.getElementById('stopwatch');

        function updateStopwatch() {
            totalSeconds++;
            
            // Calculate minutes and seconds
            let minutes = Math.floor(totalSeconds / 60);
            let seconds = totalSeconds % 60;

            // Pad single digits with a leading zero
            let formattedMinutes = String(minutes).padStart(2, '0');
            let formattedSeconds = String(seconds).padStart(2, '0');

            // Update display
            display.textContent = `${formattedMinutes}:${formattedSeconds}`;
        }

        // Run the update function every 1 second (1000 milliseconds)
        const timerInterval = setInterval(updateStopwatch, 1000);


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
 totalSeconds = 0;
        const display = document.getElementById('stopwatch');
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