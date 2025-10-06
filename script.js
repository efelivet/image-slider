    let index =0;
    const images =document.querySelectorAll("img");

   
for(let i=0;i<images.length;i++){
    images[i].style.display="none";

}
images[index].style.display="inline-block";
    
function nextImage(){
    // Hide all
for(let i=0;i<images.length;i++){
    images[i].style.display="none";

}

   index++;
if(index>=images.length) index =0;
    
images[index].style.display="inline-block";

}

function prevImage(){
    // Hide all
    for(let i=0;i<images.length;i++){
    images[i].style.display="none";

}
    index--;
if(index<0)index =images.length-1; 
 images[index].style.display="inline-block";
}