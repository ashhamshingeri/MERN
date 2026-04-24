type Form = {
    name: string;
    age: number | string;
    college: string;
    address: string;
    pastInjury?: boolean;
}

let sportsForm1: Form = {
    name: "Ashham Shingeri",
    age: "18th October 2005",
    college: "Anjuman Institute of Technology and Management",
    address: "Azad Nagar, Bhatkal",
    pastInjury: false
}
console.log(sportsForm1);


let sportsForm2: Form = {
    name: "Nehzan Sada",
    age: 21,
    college: "Anjuman Institute of Technology and Management",
    address: "Madeena Colony, Bhatkal",
    pastInjury: true
}
console.log(sportsForm2);

