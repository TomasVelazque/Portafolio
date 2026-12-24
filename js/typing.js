document.addEventListener("DOMContentLoaded", () => {
    const text = "Si puedes imaginarlo, puedes programarlo..";
    const target = document.getElementById("typing-text");

    let index = 0;
    let isDeleting = false;

    const typeSpeed = 70;
    const deleteSpeed = 40;
    const pauseAfterType = 1600;
    const pauseAfterDelete = 400;

    function loop(){
        if(!isDeleting){
            target.textContent = text.slice(0, index + 1)
            index++;

            if (index === text.length) {
                isDeleting = true;
                setTimeout(loop, pauseAfterType);
                return;
            }

            setTimeout(loop, typeSpeed);
        }else{
            target.textContent = text.slice(0, index - 1);
            index--;

            if (index === 0) {
                isDeleting = false;
                setTimeout(loop, pauseAfterDelete);
                return;
            }
            setTimeout(loop, deleteSpeed);
        }
    }

     loop();
});