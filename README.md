# Soccer Scoreboard 
A lightweight, interactive scoreboard built with HTML, CSS, and vanilla JavaScript. It allows users to track scores for Home and Away teams, view an elapsed game timer, and start a new game.
This project focuses on fundamental front-end development skills: DOM manipulation, event handling, conditional logic, and updating the interface in response to user actions.

**
Live demo run : https://soccerscoretrack.netlify.app**

**Features**
- Two-team score tracking — Displays separate scores for Home and Away.
- Flexible score updates — Add 1, 2, or 3 points to either team using on-screen buttons.
- Elapsed game timer — Automatically displays elapsed time in MM:SS format after the page loads.
- Score highlighting — Visually emphasizes the team with the higher score during play.
- New Game button — Resets both scores and the underlying elapsed-time counter.
Note: The scoring buttons are manually operated and allow 1-, 2-, or 3-point increments; they do not enforce official soccer scoring rules. 

**Technologies Used
Technology	Purpose**
HTML5	Scoreboard structure and buttons
CSS3	Layout, styling, and score highlighting
JavaScript	Score calculations, timer updates, click handling, and DOM manipulation

No framework, package manager, or external library is required.
**How to Use**
1. Open the scoreboard in a browser.
2. Click +1, +2, or +3 under Home or Away to update that team's score.
3. Watch the elapsed timer, which starts automatically when the page loads.
4. Click New Game to reset the scores and start counting elapsed time from zero again.

**Run Locally**
Clone the repository:
git clone https://github.com/sl-maravante/SoccerScoreBoard.git
cd SoccerScoreBoard
Open index.html in a web browser. You can also open the folder in Visual Studio Code and use a local development server, such as Live Server.

**Project Structure**
SoccerScoreBoard/
├── index.html   # Scoreboard UI and controls
├── index.css    # Styles and visual highlighting
└── index.js     # Score updates, timer, and game reset logic

**Key Concepts Practiced**
- Accessing and updating DOM elements
- Handling button events
- Maintaining and updating scores with JavaScript variables
- Using setInterval() to update elapsed time
- Formatting time and applying conditional CSS classes
- Resetting application state for a new game

Future Improvements
- Handle tied scores without highlighting either team.
- Update the timer display immediately when New Game is clicked.
- Add pause/resume controls for the timer.
- Add team-name customization.
- Improve responsive styling and keyboard accessibility.
- Add basic automated tests for score and timer behavior.
