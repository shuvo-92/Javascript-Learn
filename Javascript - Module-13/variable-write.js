// Below we write some type of varibale
var nam = 'Durbo';   //string type varibale in single quotation mark
var address = "Sylhet"; //string type varibale in Duble quotation mark
var country = "Bangladesh";
var isRech = true;   //boolean type varibale
var passInExam = false;
var moneyHas = 40000;  //numeric type varible

console.log("");  // nothing in here. So print a empty line
console.log("What is his name:", nam);  // , comma use for break. In quotation also a stirng that is print directly.
console.log("Home District on country:", address);
console.log("Which country:", country);
console.log("Is he rich:", isRech);
console.log("Pass in exam:", passInExam);
console.log("How much money he has:", moneyHas);

console.log("");

console.log("What type of varible is nam:", typeof nam); //typeof দিয়ে কোন টাইপ ভ্যারিয়েবল, তা চেক করা যায়।
console.log("What type of varible is isReach:", typeof isRech);
console.log("What type of varible is country:", typeof country);
console.log("What type of varible is moneyHas:", typeof moneyHas);
console.log("What type of varible is passInExam:", typeof passInExam);

console.log("");
console.log("");



/***************************************************************
 * How to write variable in right way:
 *
 * 1. No Javascript Key-Word
 * 2. No space or gap in varible name
 * 3. No quotation mark
 * 4. Can not start with number. It can be in name but Not with start.
 * 5. Variable is case sensitive. So address, Address, AddRess, aDDress all are counting as different type name.
 * 6. If your variable nam is long, you use some type of naming:
 *      ● Snake Case Name: 
 *          use _(UnderScore) in name.
 *          E.g: is_car_name_bmw
 * 
 *      ● Camel Case Name: (●'◡'●) Prefer to use it alawyas**********************************************
 *         start with small letter and every word first letter is Capital and no space.
 *           E.g: isCarNameBmw
 * 
 *      ●  Name: Pascal Case Name:
 *          Every word first letter is Capital and no space.
 *          E.g: IsCarNameBmw
 * 
 * ****************************************************** */




// Below we are convert type varible in another type: parseInt(), parseFloat()
var orangePrice = 20;
var chocolatePrice = 24;
var applePrice = "100";   // এই স্ট্রিং কে নাম্বার হিসেবে ধরা হবে। কারণ এটা কোটেশন এর ভিতরে ডিক্লেয়ার করা। তাই একে নাম্বার বানিয়ে দিবো।
// var applePrice = parseInt(applePrice); //এভাবে ভ্যারিবেলের মানকে আমরা ইন্টেজারে কনভার্ট করে দিয়েছি।
var applePrice = parseInt("100");  //ভ্যারিয়েবলে না দিয়ে সোজা মান বসিয়ে করতে পারো।
var bananaPrice = 11.67;
var bananaPrice = parseInt(bananaPrice);  //দশমিক সংখ্যাকে পুর্ণসংখ্যায় পরিবর্তন করে দিবে।
var grapePrice = parseInt("ami");  //এটাও আপেলের মতো স্ট্রি। কিন্তু এর ভেতরে নাম্বার না, লেখা আছে। তাই একে নাম্বার করা যাবে না, আপেলের মতো।
var totalAllPrice = orangePrice + chocolatePrice + applePrice + bananaPrice;

console.log("");
console.log("Orange Price koto:", orangePrice);
console.log("Chocolate Price koto:", chocolatePrice);
console.log("Apple Price koto:", applePrice);
console.log("Banana Price koto:", bananaPrice);
console.log("Grape Price koto:", grapePrice);  //আউটপুট  NaN দেখাবে। NaN মানে Not a number. কারণ লেখা স্ট্রিং কে নাম্বার করা যায় না।
console.log("--------------------------------------");
console.log("Apple ar Orange total =", orangePrice + applePrice);  //এখানে আপেল আর কমলার দাম যোগ দিলাম ভ্যারিয়েবলের মাধ্যমে।
console.log("All fruits Price(without grape) =", totalAllPrice);


console.log("");
console.log("");
console.log("");




// Below we learn set float nummber takes how many digit after point:  .toFixed()
var first = 0.1;   //নাম্বার কে ভ্যারিয়বেলে রাখলাম
var second = 0.2;
var sum = first + second; // ভ্যারিয়েবল যোগ দিলাম
const divideValueByZero = 50 / 0;  // ৫০ কে আমরা ০ দ্বারা ভাগ দিলাম। যেকোনো টা কে দিতে পারো। কত হয় উত্তর? ভাগ করা যায় না। এখানে উত্তর দিবে Infinity. 😊

console.log("First value is:", first);
console.log("Second value is:", second);
console.log("Sum or total value =", sum);  // এখানে অনেক ঘর পর্যন্ত দশমিক দেখাবে। 🙄 কেনো? কারণ আমরা এটাকে বলিনি সে কত পর্যন্ত যেতে পারবে। তাই ইচ্ছেমতো গেছে 🫡
console.log("Sum or total value = ", sum.toFixed(2));   //এখানে আমরা বলেছি দশমিকের পরে ২ ঘর যাবে।
console.log("Sum or total value = ", sum.toFixed(5));   // এখানে বলেছি দশমিকের পরে ৫ ঘর যাবে।
console.log("50 divide by 0. What is answer =", divideValueByZero);


console.log("");
console.log("");
console.log("");




// Below we are learn add, subtract, multiply and divide: +, -, *, /
var mousePad = 100;
var mouseHp = 320;
var addMousePrice = mousePad + mouseHp;
var subtractMousePrice = mouseHp - mousePad;
var multiplyMousePrice = mousePad * mouseHp;
var divideMousePrice = mousePad / mouseHp;
var modulasMousePrice = mouseHp % mousePad;

console.log("Mouse Price is: 320");
console.log("Mouse Pad Price is: 100");
console.log("Mouse + Mouse pad price =", addMousePrice);  //যোগ করা এখানে
console.log("Mouse - Mouse pad price =", subtractMousePrice);  //বিয়োগ করা এখানে
console.log("Mouse * Mouse pad price =", multiplyMousePrice);   //গুণ করা 
console.log("Mouse pad / Mouse price =", divideMousePrice);    //ভাগ করা এখানে
console.log("Mouse % Mouse pad price =", modulasMousePrice);   //ভাগশেষ কত থাকবে সেটা আউটপুট করা

console.log("");
console.log("");
console.log("");




// Below shorthand expresion hoe happen: +=, -=. *=, /=
var addPrice = 37;
// addPrice = 37 + 10;
addPrice += 10;  // এটার মানে হচ্ছে price = 37 + 10;
var subtractPrice = 89;
// subtractPrice = 89 - 12;
subtractPrice -= 12;   // এটার মানে হচ্ছে 89 - 12
var multiplyPrice = 67;
// multiplyPrice = 67 * 23;
multiplyPrice *= 23;    // এটার মানে হচ্ছে 67 * 23
var dividePrice = 45;
// dividePrice = 45 / 13;
dividePrice /= 13;     // এটার মানে হচ্ছে 45 / 13

console.log("37 + 10 =", addPrice);
console.log("89 - 12 =", subtractPrice);
console.log("67 * 23 =", multiplyPrice);
console.log("45 / 13 =", dividePrice);


console.log("");
console.log("");
console.log("");




// Below we learn how we add 2 string: 
var firstName = "Jhon";
var lastName = "Doe";
var fullName1 = firstName + lastName;
var fullName2 = firstName + " " + lastName; // মাঝখানে "" দিয়েছি কারণ আউটপুটে যাতে একটা স্পেস থাকে মাঝখানে।
var num1 = 20;
var num2 = "25";
var numAdd = num1 + num2;

console.log("First Name:", firstName);
console.log("Last Name:", lastName);
console.log("Full Name without space:", fullName1);
console.log("Full Name with space:", fullName2);
console.log("--------------------------------------");
console.log("First value:", num1);
console.log("Second value:", "25");
console.log('40 + "20" =', numAdd);
// এখানে নাম্বার আর স্ট্রিং যোগ করা হয়েছে। কিন্তু আউটপুট হিসেবে দেখাবে ২০২৫। কারণ একটা স্ট্রিং 🙄। এরকুঅম শুধু যোগের ক্ষেত্রে হবে। -, *, / হবে না।



console.log("");
console.log("");
console.log("");
console.log("");
console.log("");
console.log("");

console.log("=================== Module end ========================");