function calculate(){
    var name = document.getElementById("name").value;
    var s1 = parseInt(document.getElementById("sub1").value) || 0;
    var s2 = parseInt(document.getElementById("sub2").value) || 0;
    var s3 = parseInt(document.getElementById("sub3").value) || 0;
    var s4 = parseInt(document.getElementById("sub4").value) || 0;
    var s5 = parseInt(document.getElementById("sub5").value) || 0;

    var total = s1 + s2 + s3 + s4 + s5;
    var percentage = (total / 500) * 100;
    var grade = "";

    if(percentage >= 80){
        grade = "A+";
    } 
    else if(percentage >= 70){
        grade = "A";
    } 
    else if(percentage >= 60){
        grade = "B";
    } 
    else if(percentage >= 50){
        grade = "C";
    } 
    else{
        grade = "Fail";
    }

    document.getElementById("output").innerHTML =
        "Name: " + name + "<br>" +
        "Total Marks: " + total + "/500<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Grade: " + grade;
}