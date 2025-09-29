// Create three functions:
// downloadMovie1() → resolves "Movie 1 downloaded" after 1 second
// downloadMovie2() → resolves "Movie 2 downloaded" after 2 seconds
// downloadMovie3() → resolves "Movie 3 downloaded" after 3 seconds


function downloadMovie1() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Movie 1 downloaded"), 1000);
    });
}

function downloadMovie2() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Movie 2 downloaded"), 2000);
    });
}

function downloadMovie3() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Movie 3 downloaded"), 3000);
    });

}



// Part A – Sequential
// Write an async function that downloads all three movies one by one (using await for each).
// Print the result of each movie as soon as it finishes.

// async function downloadonebyone() {
//     const m1 = await downloadMovie1();
//     console.log(m1);
//     const m2 = await downloadMovie2();
//     console.log(m2);
//     const m3 = await downloadMovie3();
//     console.log(m3);
// }
// downloadonebyone();

// Part B – Parallel with Promise.all
// Write an async function that downloads all three movies at the same time.
// Use Promise.all and print the array of results.

// async function downloadall() {
//     const all = await Promise.all([downloadMovie1(), downloadMovie2(), downloadMovie3()])
//     console.log(all)
// }
// downloadall()

// Part C – Fastest with Promise.race
// Write an async function that starts all three downloads.
// Use Promise.race to print which movie finishes first.

async function race(){
    const racee = await Promise.race([downloadMovie1(), downloadMovie2(), downloadMovie3()])
    console.log(racee)
}
race()