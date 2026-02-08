
// cons: means value almost never change
// let: value alaways change.
// var: We don't use it from now.

console.log("-------------------------");
//varible
const ammount = 200;
console.log("Given ammount is:", ammount);
if (ammount > 100) {
    console.log("Number is bigger than =", true);
}
else {
    console.log("Number is smaller than =", false);
}


console.log("");
console.log("");
console.log("");




// loop means one process continue infinite time. if it's not have any stopper it is going & going
// Bwlow we learn loop: for, while, do-while

const numbers = [12, 34, 65, 45, 96, 56];
console.log("Show me given array:", numbers); //পুরো অ্যারে আউটপুট হবে।
console.log(""); // ফাঁকা লাইন দিলাম
console.log("Give all number in array one by one:");

for (const num of numbers) {   //অ্যারে থেকে for of লুপটি ভেঙ্গে ভেঙ্গে মান বের করে দিবে। এটা সবথেকে বেশি কাজে লাগবে।
    console.log((num));
}

console.log("");
console.log("----------------------------------------------------");
console.log("");

const friends = ["anu", "jini", "minu", "tinu", "dinu", "rini", "sini"];
console.log("Show me your frinds name array:", friends);
console.log("");
console.log("Those are my classmate:");
for (const friend of friends) {
    console.log((friend));
}


console.log("");
console.log("----------------------------------------------------");