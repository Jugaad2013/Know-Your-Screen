function detectDeviceType(){
    const width = window.innerWidth;
    const output = document.getElementById("device-type");
    const body = document.body;

    body.className = "";
    if(width <= 480){
        body.classList.add("mobile");
        output.innerText = "📱 You're viewing on a Mobile device (<=480px)";
    } else if (width <= 768){
        body.classList.add("Tablet");
        output.innerText = "📲 You're viewing on a Tablet (481px - 768px)";
    } else if(width <= 1024){
        body.classList.add("Laptop");
        output.innerText = "💻 You're viewing on a Small Laptop (769px - 1024px)";
    } else if (width <=1440){
        body.classList.add("desktop");
        output.innerText = "🖥️ You're viewing on a Desktop (1025px - 1440px)";
    } else {
        body.classList.add("Large");
        output.innerText = "📺 You're viewing on a Large Screen (>1441px)";
    }
}

window.addEventListener('load', detectDeviceType);
window.addEventListener('resize', detectDeviceType);