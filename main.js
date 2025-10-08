//I'm a scary gargolye on a tower that you made with plastic power.
//Your rhinestopne eyes are like factories far away
//When the paralytic dreams that we all seem to keep
//Drive on engines till they weep
var canvas = new fabric.Canvas("myCanvas");
const goalText = document.getElementById("goalText");



roverX = 20;
roverY = 20;

goalMinX = 450;
goalMaxX = 600;

goalMinY = 450;
goalMaxY = 500;
        //range x = 450 - 600
        //range y = 450 - 500

var player_object = "";
var block_image_object = "";

roverImage = "steve.png";
roverW = 100;
roverH = 90;
blockImageW = 20;
blockImageH = 20;
bSizeCap = 500;






function update(){
    fabric.Image.fromURL("steve.png", function(Img){
    player_object = Img;
    player_object.scaleToWidth(150);
    player_object.scaleToHeight(140);
    player_object.set({
        top:roverY,
        left:roverX
    });
    canvas.add(player_object);
   });
}

function new_image(get_image){
    fabric.Image.fromURL(get_image, function(Img) {
    block_image_object = Img;

    block_image_object.scaleToWidth(blockImageW);
    block_image_object.scaleToHeight(blockImageH);
    block_image_object.set({
        top:roverY,
        left:roverX
    });
    canvas.add(block_image_object)
    });
}


window.addEventListener("keydown", myKeyDown);

function myKeyDown(e){
    keyPressed = e.keyCode;
    console.log(keyPressed);

    if(e.shiftKey == true && keyPressed == "81")
    {
        if (blockImageH > 10){
        console.log("shrink");
        blockImageH = blockImageH - 10;
        blockImageW = blockImageH;
        document.getElementById("currentWidth").innerHTML = blockImageW;
        document.getElementById("currentHeight").innerHTML = blockImageH;
    }
    }
    if(e.shiftKey == true && keyPressed == "69")
    {
        if (blockImageH < bSizeCap){
        console.log("grow");
        blockImageH = blockImageH + 10;
        blockImageW = blockImageH;
        document.getElementById("currentWidth").innerHTML = blockImageW;
        document.getElementById("currentHeight").innerHTML = blockImageH;
    }
    }










    if(keyPressed == "38" || keyPressed == "87")
    {
        up();
        console.log("up");
    }
    if(keyPressed == "40" || keyPressed == "83")
    {
        down();
        console.log("down");
    }
    if(keyPressed == "37" || keyPressed == "65")
    {
        left();
        console.log("left");
    }
    if(keyPressed == "39" || keyPressed == "68")
    {
        right();
        console.log("right");
    }

    

}

function up(){
if (roverY >= 10){
    roverY = roverY - 10;
    console.log("Y is now" + roverY + ", X is now" + roverX);
    canvas.remove(player_object);
    update();

     if (roverX <= goalMaxX && roverX >= goalMinX && roverY <= goalMaxX && roverY >= goalMinX){
        //range x = 450 - 600
        //range y = 450 - 500
        console.log("GOAL HIT THE MARK");
        goal();
     } else {
        notGoal();
        console.log("did not hit the mark 🥀🥀🥀🥀🥀🥀🥀💔💔💔💔😭😭😭😭");
     }
}
}
function down(){
if (roverY <= 490){
    roverY = roverY + 10;
    console.log("Y is now" + roverY + ", X is now" + roverX);
    canvas.remove(player_object);
    update();
         if (roverX <= goalMaxX && roverX >= goalMinX && roverY <= goalMaxX && roverY >= goalMinX){
        //range x = 450 - 600
        //range y = 450 - 500
        console.log("GOAL HIT THE MARK");
        goal();
     } else {
        notGoal();
        console.log("did not hit the mark 🥀🥀🥀🥀🥀🥀🥀💔💔💔💔😭😭😭😭");
     }
    

}
}
function left(){
if (roverX >= 10){
    roverX = roverX - 10;
    console.log("Y is now" + roverY + ", X is now" + roverX);
    canvas.remove(player_object);
    update();
         if (roverX <= goalMaxX && roverX >= goalMinX && roverY <= goalMaxX && roverY >= goalMinX){
        //range x = 450 - 600
        //range y = 450 - 500
        console.log("GOAL HIT THE MARK");
        goal();
     } else {
        notGoal();
        console.log("did not hit the mark 🥀🥀🥀🥀🥀🥀🥀💔💔💔💔😭😭😭😭");
     }
}
}
function right(){
if (roverX <= 890){
    roverX = roverX + 10;
    console.log("Y is now" + roverY + ", X is now" + roverX);
    canvas.remove(player_object);
    update();
         if (roverX <= goalMaxX && roverX >= goalMinX && roverY <= goalMaxX && roverY >= goalMinX){
        //range x = 450 - 600
        //range y = 450 - 500
        console.log("GOAL HIT THE MARK");
        goal();
     } else {
        notGoal();
        console.log("did not hit the mark 🥀🥀🥀🥀🥀🥀🥀💔💔💔💔😭😭😭😭");
     }
}
}


function goal(){
    console.log("GOAL HIT THE MARK");
    goalText.innerHTML = "wow goal"

}
function notGoal(){
    console.log("did not hit the mark 🥀🥀🥀🥀🥀🥀🥀💔💔💔💔😭😭😭😭");
    goalText.innerHTML = ""

}