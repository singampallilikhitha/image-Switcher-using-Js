let isShow = true;
const change = () => {
    let myImage = document.getElementById("myImage");
    if(isShow){
        myImage.src = "Doraemon.png";
        isShow = !isShow;
    }
    else{
        myImage.src = "shinchan.jpg";
        isShow = !isShow;
    }
}
