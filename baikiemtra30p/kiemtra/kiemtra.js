let studentName="Quý, Nam, Lan, Hùng, Nam";
let students=studentName.split(",");
console.log("Mảng học sinh :",students);

students.reverse()
console.log("Mảng đảo ngược là:",students);

if(students.includes("Lan")){
    console.log("Tên lan không tồn tại trong mảng");
}else{
    console.log("Tên Lan tồn tại trong mảng")
}
let indexNam =0;
indexNam =students.indexOf("Nam");
console.log("Vị trí đầu tiên của tên Nam là:",indexNam)
