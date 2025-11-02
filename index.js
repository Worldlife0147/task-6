/* Interns have names and an Array of task scores */
const interns = [
    {name: "Ester", scores: [9, 8, 9, 8, 9]},
    {name: "Godswill", scores: [8, 10, 9, 7, 8]},
    {name: "Iniobong", scores: [8, 6, 8.5, 9, 6]},
    {name: "Okorie", scores: [9, 0, 4, 5, 8]},
    {name: "Tobechukwu", scores: [10, 10, 10, 10, 9]},
];

function averageLastFive(scores) {
    /* To get the last 5 scores */
    let lastFive = scores.slice(-5);

    let sum = 0;
    for (let i = 0; i < lastFive.length; i++) {
        sum += lastFive[i];
    }

    return sum / lastFive.length;
}

console.log(averageLastFive(internScores));

interns.forEach(intern => {
    let average = averageLastFive(intern.scores);
   console.log('${intern.name} - average score: ${average}');
});