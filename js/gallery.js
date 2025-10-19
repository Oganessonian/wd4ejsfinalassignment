/*Name this external file gallery.js*/


function upDate(previewPic){
 /* In this function you should 
    1) change the url for the background image of the div with the id = "image" 
    to the source file of the preview image
    
    2) Change the text  of the div with the id = "image" 
    to the alt text of the preview image 
    */
	document.getElementById("image").innerHTML= previewPic.alt;
	document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')" ;
  
	}

function unDo(){
     /* In this function you should 
    1) Update the url for the background image of the div with the id = "image" 
    back to the orginal-image.  You can use the css code to see what that original URL was
    
    2) Change the text  of the div with the id = "image" 
    back to the original text.  You can use the html code to see what that original text was
    */
	document.getElementById("image").style.backgroundImage = "url('')";
    document.getElementById("image").innerHTML= "<br><br><br><br>Hover over a women empowerment image  to display here";
	}


function setTabIndexAndFocus(){
    const picArray = document.getElementsByClassName("preview");
    console.log("Number of images found:", picArray.length);
    
    for (let i = 0; i < picArray.length; i++){
        picArray[i].setAttribute("tabindex", "0");
        console.log("Tabindex set for image", i, ":", picArray[i].getAttribute("tabindex"));
        picArray[i].addEventListener("focus", function() {
            upDate(this);
        });
        
        picArray[i].addEventListener("blur", function() {
            unDo();
        });
    }
}

setTabIndexAndFocus(); /*withotut this the function was not working*/
function loadfunction() {
    alert("Welcome to Interactive Image Gallery!");
}
document.addEventListener("DOMContentLoaded", loadfunction()); /*I created this because it was written that it should be done thorugh JavaScript, not through html So, through the ahove function we need not write the onload in html directly*/
