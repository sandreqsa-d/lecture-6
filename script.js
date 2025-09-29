
// Part A – Sequential
// Write an async function that downloads all three movies one by one (using await for each).
// Print the result of each movie as soon as it finishes.

async function downloadonebyone() {
    const m1 = await downloadMovie1();
    console.log(m1);
    const m2 = await downloadMovie2();
    console.log(m2);
    const m3 = await downloadMovie3();
    console.log(m3);
}
downloadonebyone();


// Part B – Parallel with Promise.all
// Write an async function that downloads all three movies at the same time.
// Use Promise.all and print the array of results.

async function downloadall() {
    const all = await Promise.all([downloadMovie1(), downloadMovie2(), downloadMovie3()])
    console.log(all)
}
downloadall()

// Part C – Fastest with Promise.race
// Write an async function that starts all three downloads.
// Use Promise.race to print which movie finishes first.

async function race(){
    const racee = await Promise.race([downloadMovie1(), downloadMovie2(), downloadMovie3()])
    console.log(racee)
}
race()