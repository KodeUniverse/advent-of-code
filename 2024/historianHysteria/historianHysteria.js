const { writeFileSync, readFileSync } = require('fs');


function readInputIntoLists(filename) {

    const input = readFileSync(filename, encoding='utf-8');
    
    const byLine = input.split("\n");
    const list1 = [], list2 = []; 

    for (let i = 0; i < byLine.length - 1; i++){
        const splitLine = byLine[i].split("  ");
        list1.push(splitLine[0]);
        list2.push(splitLine[1]);
    }
    
    return [list1, list2]
}

function calcTotalDistance(list1, list2) {

    const lists = [list1, list2];
    lists.forEach((arr) =>{
        arr.sort();
    });

    const writeList = []
    for (let j = 0; j < list1.length; j++){
        writeList.push(list1[j] + "   " + list2[j] + "\n");
    }
    
    writeList.forEach((line) => {
        writeFileSync("debug/sorted_lists.txt", line, {encoding: 'utf-8', flag: "a"});
    });

    let cumSum = 0;
    for (let i = 0; i < list1.length; i++){
        let distance = Math.abs(list1[i] - list2[i]);
        writeFileSync("debug/distances_sorted.txt", `${distance}\n`, { encoding: "utf-8", flag: "a"});
        cumSum += distance;
    }
    return cumSum;
}


function main() {
    const data = readInputIntoLists("input.txt");
    console.log(`Total distance between lists: ${calcTotalDistance(...data)}`);
}

main();
