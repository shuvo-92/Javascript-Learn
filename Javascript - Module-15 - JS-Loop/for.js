// for লুপ হলো আদি ও অকৃত্রিম লুপ বা অরিজিনাল লুপ
// for আর while লুপ এর মাঝে কোনো পার্থক্য নাই। while ভেঙে ভেঙে লেখা হয় আর for সংক্ষেপে লেখা হয়।

// for loop Structure: 

// for (    ;    ;   ) {      }
// for ( firsr part ; second part ; third part ) { loop statements }
// for ( loop variable declaration ; loop condition, loop varaible change ) { loop statemanet }

// for ( লুপের ভ্যারিয়েবল ডিক্লেয়ার ; লুপ এর কন্ডিশন ; লুপ ভ্যারিয়েবল চেঞ্জার ) { লুপের স্টেটমেন্ট }
// Example: for ( let num = 0; num < 5; num++) { console.log (num);} 

// Below we learn how for loop works:

for (let i = 0; i <= 10; i += 1) {
    console.log("", i);
    // i কেনো? জাস্ট একটা অক্ষর দিয়ে নাম দিয়েছি। দেখতে ও কুল আর প্রফেশনাল লাগে 😏
    // i += 1, i++, i = i +1 একই। যেকোনো একটা দিলেই হবে। তবে i++ দিলে প্রফেশনাল লাগে।
}
