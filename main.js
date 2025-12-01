const testGrade = Math.floor(Math.random()*100);

if(testGrade >= 0 && testGrade<=65){
    console.log('You get an F');
} else if(testGrade > 65 && testGrade <= 70){
    console.log('You get a D');
} else if(testGrade > 70 && testGrade <=79){
    console.log('You get a C');
} else if(testGrade >= 80 && testGrade<=89){
    console.log('You get a B');
}else if(testGrade >= 90 && testGrade <= 100){
    console.log('You get an A');
}
