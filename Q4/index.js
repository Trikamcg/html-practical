var image=document.querySelector("#img1");
var btn=document.querySelector("#show");

btn.addEventListener('click',()=>{
    if(image.style.display==="none"){
        image.style.display="block";
    }
    else{
        image.style.display="none";
    }
})

sessionStorage.setItem("image", image.src);
const stored = sessionStorage.getItem("image");
if (stored) {
    image.src = stored;
}