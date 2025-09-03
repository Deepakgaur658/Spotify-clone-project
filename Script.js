
let songlist = [
  {songFile: "songs/song1.mp3.mp3" },
  {songFile: "songs/song2.mp3" },
  {songFile: "songs/song3.mp3" },
  {songFile: "songs/song4.mp3" },
  {songFile: "songs/song5.mp3" },
  {songFile: "songs/song6.mp3" },
  {songFile: "songs/song7.mp3" },
  {songFile: "songs/song8.mp3" },
  {songFile: "songs/song9.mp3" },
  {songFile: "songs/song10.mp3" },
  {songFile: "songs/song11.mp3" },
  {songFile: "songs/song12.mp3" }
];



let playbtn=document.getElementById("playbtn")
let playicon=document.getElementById("playicon")
let playseek=document.getElementById("playseek")


let currentSongIndex = 0;
let audioElement = new Audio(songlist[currentSongIndex].songFile);


// -------play toggle------
function player__controls(){
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
    else{
        audioElement.pause();
        playicon.src="play-solid-full.svg"
    }

}


// ===== Next song =====
function nextSong() {
  audioElement.pause();
  currentSongIndex = (currentSongIndex + 1) % songlist.length;// loop back to first
  audioElement.src = songlist[currentSongIndex].songFile;
  audioElement.currentTime = 0;
  audioElement.play();
  playicon.src = "circle-pause-regular-full.svg";
}

// ===== Previous song =====
function prevSong() {
  audioElement.pause();
  currentSongIndex = (currentSongIndex - 1 + songlist.length) % songlist.length;
  audioElement.src = songlist[currentSongIndex].songFile;
  audioElement.currentTime = 0;
  audioElement.play();
  playicon.src = "circle-pause-regular-full.svg";
}

// ========player_seek_update========
function seek(){
    if(audioElement.duration){
        let progress=(audioElement.currentTime/audioElement.duration)*100;
        playseek.value=progress
    }
}
audioElement.ontimeupdate = seek;
audioElement.addEventListener("ended", nextSong);


// =======define changeSeek function========
 function changeSeek() {
    audioElement.currentTime = (playseek.value / 100) * audioElement.duration;
  }

playseek.oninput = changeSeek;



function song1(){
   if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    } 
}

function song2(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+1].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song3(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+2].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song4(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+3].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song5(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+4].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song6(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+5].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song7(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+6].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song8(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+7].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song9(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+8].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song10(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+9].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song11(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+10].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}
function song12(){
     if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.src = songlist[currentSongIndex+11].songFile;
        audioElement.play()
        playicon.src="circle-pause-regular-full.svg"
    }
}










