
const message= document.getElementById("message");
let movementCount = 0;
let move = false;
let steptimer;
let watching = false;
setTimeout(function() {
    watching=true;
    message.textContent = " 👁️ Survilance activated. DO not move";
    console.log("Started watching mouse movements.",watching);
},5000);
document.addEventListener("mousemove", function(event){
    if (watching) 
    {
        if (!move) 
        {
            movementCount++;
            move=true;

            if (movementCount === 1)
            {
                message.textContent = "I told you NOT TO MOVE!";
            }
            else if (movementCount === 2) 
            {
                message.textContent = "👁️ I can see you?..Final warning ⚠️ ";
            }
            else if (movementCount === 3) 
            {
                message.textContent = "OK You are testing my patience..Virus loaded";
            }
            else if(movementCount === 4)
            {
                if(event.clientX > window.innerWidth * 0.7) 
                {
                    message.textContent = "what are doing on the right side.it's OVER 💀";
                }
                else if(event.clientX < window.innerWidth * 0.3) 
                {
                    message.textContent = " Running to the left? I'm already there.";
                }
                else
                {
                message.textContent = "☠️ Nowhere to hide. Agents dispatched.";
            }
            }
            else if(movementCount===5)
            {
                if(event.clientX < window.innerWidth * 0.3) 
                {
                    message.textContent = " Running to the left? I'm already there.";
                }
                else if(event.clientX > window.innerWidth * 0.7) 
                {
                    message.textContent = "what are doing on the right side.it's OVER 💀 ";
                }
                else
                {
                message.textContent = " 💀 Your IP has been logged. Enjoy your last move.";
                }
            }
            if (movementCount === 6) {
                message.textContent = "💀 SYSTEM BREACHED. Agents are here.";
                message.setAttribute('data-text', '💀 SYSTEM BREACHED. Agents are here.');
                document.body.classList.add('glitch');
            }

        
        console.log(event.clientX, event.clientY);
        }
        clearTimeout(steptimer);

        steptimer = setTimeout(function() {
            move=false;
        }, 1000);
    }
});  