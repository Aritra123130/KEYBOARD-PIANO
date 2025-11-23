let h1 = document.querySelector('h1');
let body = document.body;
let arr = [new Audio("./sounds-notes/28.mp3"),new Audio("./sounds-notes/29.mp3"),new Audio("./sounds-notes/31.mp3"),new Audio("./sounds-notes/32.mp3"),new Audio("./sounds-notes/34.mp3"),new Audio("./sounds-notes/35.mp3"),new Audio("./sounds-notes/36.mp3"),new Audio("./sounds-notes/37.mp3"),new Audio("./sounds-notes/38.mp3"),new Audio("./sounds-notes/39.mp3"),new Audio("./sounds-notes/40.mp3"),new Audio("./sounds-notes/41.mp3"),new Audio("./sounds-notes/42.mp3"),new Audio("./sounds-notes/43.mp3"),new Audio("./sounds-notes/44.mp3")];
console.log(arr.length);
body.addEventListener('keydown', function (rem) {
    let v = rem.key;
    console.log(rem.key);
    h1.innerHTML=rem.key;
    if(v==="a"){
        arr[0].play();
    }
     if(v==="b"){
        arr[1].play();
    }
     if(v==="Enter"){
        arr[2].play();
    }
     if(v==="CapsLock"){
        arr[3].play();
    }
     if(v==="c"){
        arr[4].play();
    }
     if(v==="w"){
        arr[5].play();
    }
     if(v==="d"){
        arr[6].play();
    }
     if(v==="e"){
        arr[7].play();
    }
     if(v==="f"){
        arr[8].play();
    }
     if(v==="g"){
        arr[9].play();
    }
     if(v==="h"){
        arr[10].play();
    }
    if(v==="v"){
        arr[11].play();
    }
     if(v==="r"){
        arr[12].play();
    }
     if(v==="l"){
        arr[13].play();
    }
    
});
