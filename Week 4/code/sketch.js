/*
For this exercies, I wanted to intentionally make use of the static noise texture. This immediately reminded me of rays
and radiation from the sun. So the element I created first was the giant orange circle for the sun. I played around
with the circle distance and noise distribution. I used different coloured waves to create the radiation waves, placing
them at the meeting point of a few lines to bring in some order to the otherwise flowy composition. I had to tweak the
X and Y coordinates of the lines and waves to have them meet exactly. For one of the lines I dispersed it to create a
sheer cast of light blue in the sea of dark blue. 
Overall, this exercise tuaght me how important a bunch of numbers are and how they can change entire compositions and
with that, moods as well.
*/

function setup() {
    createCanvas(512, 512);
    frameRate(24);
    noFill();
}

function draw() {
    background(71, 11, 218);

    // background
    stroke(0);
    var standardDeviation = 400;
    for (var i = 0; i < 5000; i++) {
        var backDist = randomGaussian(20, standardDeviation);
        var b = createVector(backDist, random(-height, height));
        point(b.x, b.y);
    }

    // circle
    stroke(238, 123, 48);
    translate(width / 5, height / 4);
    for (var i = 0; i < 80000; i++) {
        var cirDist = (max(random(5, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
        
    }

    // top line
    stroke(0, 157, 244);
    //for (var i = 0; i < 500; i++) {
    //    var lineX = random(80, 350);
    //    var lineY = random(20 - 10, 20 + 10);
    //    point(lineX, lineY);
    //}

    // bottom line
    for (var i = 20; i < 2000; i++) {
        var lineX = random(120, 1400);
        var lineY = random(30 - 10, 320 + 20);
        point(lineX, lineY);
    }

    // left & right lines
    for (var i = 0; i < 2000; i++) {
        var leftLineX = random(130, 90 + 10);
        var leftLineY = max(random(10, 300), random(10, 30));
        point(leftLineX, leftLineY);

        var rightLineX = random(30, 40 + 10);
        var rightLineY = max(random(1, 120), random(1, 30));
        point(rightLineX, rightLineY);
    }



    //// pink wave
    push();
    stroke(202, 5, 77);
    translate(0, height / 2 + 10);
    var amp = 20;
    for (var i = 1000; i < 12000; i++) {
        var waveX = random(100, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-25, 15);
        point(waveX, waveY);
    }
    pop();
//// blue wave
    push();
    translate(0, height / 2 + 10);
    var amp = 20;
    for (var i = 1000; i < 12000; i++) {
        var waveX = random(100, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-05, 15);
        point(waveX, waveY);
    }
    pop();
    // green wave
    push();
    stroke(211, 226, 152);
    translate(0, height / 20);
    var amp = 20;
    for (var i = 0; i < 10000; i++) {
        var waveX = random(30, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-30, 15);
        point(waveX, waveY);
    }
    pop();
    // yellow wave
    push();
    stroke(255, 213, 0);
    translate(0, height / 20);
    var amp = 20;
    for (var i = 0; i < 10000; i++) {
        var waveX = random(30, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-10, 15);
        point(waveX, waveY);
    }
    pop();
    
}
