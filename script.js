    let index =0;
    const images =document.querySelectorAll("img");

  function showImage(){
    // entire image hidden
 for(let i=0;i<images.length;i++){
    images[i].style.display="none";

}
// only the first index image index =0 is shown
images[index].style.display="inline-block";
    
   
  }

 showImage();
 

function nextImage(){
// Hide all images
 
showImage()
   index++;
if(index>=images.length) index =0;

  


}

function prevImage(){
    // Hide all
showImage();
    index--;
if(index<0)index =images.length-1; 
    
}
