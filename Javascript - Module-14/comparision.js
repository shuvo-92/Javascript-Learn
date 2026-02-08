// Below we learn comparision in javascript: >, <, ==, <=, >=
console.log("");
console.log("-----------------------------------------");

console.log("5 > 10 :", 5 > 10); // ৫ এখানে ১০ এর থেকে বড় নয় তাই ফলস দেখাবে
console.log("5 < 10 :", 5 < 10); // ১০, ৫ এর থেকে বড় তাই ট্রু
console.log("5 == 10 :", 5 == 10);  //৫ আর ১০ সমান না 😶 ফলস/মিথ্যা
console.log("10 == 10 :", 10 == 10);  //১০ আর ১০ সমান তাই সত্য বা ট্রু
console.log("10 >= 10 :", 10 >= 10);  //১০ এখানে ১০ এর বড় বা সমান হতে হবে। যেহেতু সমান তাই সত্য
console.log("12 <= 10 :", 12 <= 10);    //১০ তো ১২ এর থেকে বড় ও না সমান ও না তা মিথ্যা/ফলস
console.log("100 <= 100 :", 100 <= 100);  // ১০০ ১০০ এর সমান বা ছোট হতে হবে। এখানে সমান আছে তাই সত্য
console.log("89<= 100 :", 89 <= 100);  // ১০০ ১০০ এর সমান বা ছোট হতে হবে। এখানে সমান আছে তাই সত্য
console.log("10 == 10.2 :", 10 == 10.2);  //এই দুইটা সমান না তাই মিথ্যা স্বাভাবিক

console.log("");
console.log("");
console.log("");



// ====== In varibale value compare ============//
var peyaraPrice = 100;
var applePrice = 250;
console.log("Peyara Price:", peyaraPrice);
console.log("Apple Price:", applePrice);
// console.log("");
console.log("Is Peyara price is bigger than Apple Price:", peyaraPrice > applePrice); //এখানে পেয়ারার দাম আপেলের দামের থেকে বড় নয় তাই false.
console.log("Is Apple price is bigger than Peyara Price:", applePrice >= peyaraPrice); //এখানে আপেলের দাম পেয়ারা থেকে বড় বা পেয়ারার দামের সমান না তাই true দেখায়।


console.log("");
console.log("");
console.log("");



/**************************************
 *     ==       দিলে শুধু মান তুলনা করবে। মান কোন ধরনের ডাটা টাইপ তা তুলনা করবে না।
 * মান ও ডাটা টাইপ একসাথে তুলনা করার জন্য    ===   দেয়া হয়। মানে ৩টা 
 *  
 * নিচের উদাহরণ গুলো দেখোঃ
 *********************************** */

console.log("10 == 10 :", 10 == 10);  //এখানে শুধু ভ্যালু তুলনা করবে। ডাটা টাইপ না।
console.log('10 ==="10":', 10 === "10");  //মান + ডাটা টাইপ দুইটাই তুলনা করবে। দেখাবে মিথ্যা। কারণ এখানে স্ট্রিং আর নাম্বার আছে।
console.log('"10" === "10" :', "10" === "10");   //এখানে আবার সত্য দেখাবে কারণ দ্মান আর ভ্যালু দুইটাই সমান।
console.log('10 === "Tomato" :', 10 === "Tomato");  //এটা মিথ্যা কারণ কোনো মিল নেই। 

console.log("---------------------------");
// Some wreid exceptional
console.log("10 != 10 :", 10 != 10); // ১০ ,১০ এর সমান না এটা তো মিথ্যা। তাই মিথ্যা দেখাবে। 🙄🥶
console.log('10 != "10" :', 10 != "10");



console.log("");
console.log("");
console.log(" ============== Comparison Part End ====================");
