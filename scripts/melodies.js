let melody; // Global variable to hold the audio object

const firstMelody = document.querySelector('.melody1');
    firstMelody.addEventListener('click',()=> {
        firstMelodyfunction();
        } 
    );
    document.addEventListener('keydown' , (event)=> {
        if (event.key === 'Q' || event.key === 'q') {
        event.key === firstMelodyfunction () ;
    }});
    function firstMelodyfunction () {
      if (melody) {
        melody.pause(); // Stop any playing melody
        melody.currentTime = 0;
    }
    melody = new Audio (`melodis/beautiful-piano-melody-303685.mp3`)
    melody.play();
    };
    document.getElementById("stopBtn").onclick = () => {
      if (melody) {
          melody.pause();
          melody.currentTime = 0;
      }
    };
   document.addEventListener("keydown", (event) => {
    if (event.code === 'Space') {
        event.preventDefault(); // ✨ This line is important
        if (melody) {
            melody.pause();
            melody.currentTime = 0;
        }
    }
});
const secondMelody = document.querySelector('.melody2');
    secondMelody.addEventListener('click',()=> {
        secondMelodyfunction();
        } 
    );
    document.addEventListener('keydown' , (event)=> {
        if (event.key === 'w' || event.key === 'W') {
        event.key === secondMelodyfunction () ;
    }});
    function secondMelodyfunction () { 
      if (melody) {
        melody.pause(); // Stop any playing melody
        melody.currentTime = 0;
    }
    melody = new Audio (`melodis/instrumental-background-melody-01-317661.mp3`)
    melody.play();
    };
    document.getElementById("stopBtn").onclick = () => {
      if (melody) {
          melody.pause();
          melody.currentTime = 0;
      }
    };
    document.addEventListener("keydown", (event) => {
      if (event.code === 'Space') {
          event.preventDefault(); // ✨ This line is important
          if (melody) {
              melody.pause();
              melody.currentTime = 0;
          }
      }
    });

const thirdMelody = document.querySelector('.melody3');
    thirdMelody.addEventListener('click',()=> {
        thirdMelodyfunction();
        } 
    );
    document.addEventListener('keydown' , (event)=> {
        if (event.key === 'E' || event.key === 'e') {
        event.key === thirdMelodyfunction () ;
    }});
    function thirdMelodyfunction () { 
      if (melody) {
        melody.pause(); // Stop any playing melody
        melody.currentTime = 0;
    }
    melody = new Audio (`melodis/piano-instrumental-335888.mp3`)
    melody.play();
    };
    document.getElementById("stopBtn").onclick = () => {
      if (melody) {
          melody.pause();
          melody.currentTime = 0;
      }
    };
    document.addEventListener("keydown", (event) => {
      if (event.code === 'Space') {
          event.preventDefault(); // ✨ This line is important
          if (melody) {
              melody.pause();
              melody.currentTime = 0;
          }
      }
    });

const fourthMelody = document.querySelector('.melody4');
    fourthMelody.addEventListener('click',()=> {
        fourthMelodyfunction();
        } 
    );
    document.addEventListener('keydown' , (event)=> {
        if (event.key === 'r' || event.key === 'R') {
        event.key === fourthMelodyfunction () ;
    }});
    function fourthMelodyfunction () {
      if (melody) {
        melody.pause(); // Stop any playing melody
        melody.currentTime = 0;
    }
    melody = new Audio (`melodis/calm-background-piano-music-239267.mp3`)
    melody.play();
    };
    document.getElementById("stopBtn").onclick = () => {
      if (melody) {
          melody.pause();
          melody.currentTime = 0;
      }
    };
    document.addEventListener("keydown", (event) => {
      if (event.code === 'Space') {
          event.preventDefault(); // ✨ This line is important
          if (melody) {
              melody.pause();
              melody.currentTime = 0;
          }
      }
    });

const fifthMelody = document.querySelector('.melody5');
    fifthMelody.addEventListener('click',()=> {
        fifthMelodyfunction();
        } 
    );
    document.addEventListener('keydown' , (event)=> {
        if (event.key === 't' || event.key === 'T') {
        event.key === fifthMelodyfunction () ;
    }});
    function fifthMelodyfunction () {
      if (melody) {
        melody.pause(); // Stop any playing melody
        melody.currentTime = 0;
    }
    melody = new Audio (`melodis/soft-piano-melody-relaxing-instrumental-music-305885.mp3`)
    melody.play();
    };
    document.getElementById("stopBtn").onclick = () => {
      if (melody) {
          melody.pause();
          melody.currentTime = 0;
      }
    };
    document.addEventListener("keydown", (event) => {
      if (event.code === 'Space') {
          event.preventDefault(); // ✨ This line is important
          if (melody) {
              melody.pause();
              melody.currentTime = 0;
          }
      }
    });

const sixthMelody = document.querySelector('.melody6');
    sixthMelody.addEventListener('click',()=> {
        sixthMelodyfunction();
        } 
    );
    document.addEventListener('keydown' , (event)=> {
        if (event.key === 'y' || event.key === 'Y') {
        event.key === sixthMelodyfunction () ;
    }});
    function sixthMelodyfunction () { 
      if (melody) {
        melody.pause(); // Stop any playing melody
        melody.currentTime = 0;
    }
    melody = new Audio (`melodis/0521_2-piano-wonder-world-melody-sad-144635.mp3`)
    melody.play();
    };
    document.getElementById("stopBtn").onclick = () => {
      if (melody) {
          melody.pause();
          melody.currentTime = 0;
      }
  };
  document.addEventListener("keydown", (event) => {
      if (event.code === 'Space') {
          event.preventDefault(); // ✨ This line is important
          if (melody) {
              melody.pause();
              melody.currentTime = 0;
          }
      }
    });
