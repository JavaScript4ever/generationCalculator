const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');
const ageInput = document.querySelector('#age');
const submitBtn = document.querySelector('#submitBtn');
const resetBtn = document.querySelector('#resetBtn');

class User{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }

    getUserGeneration(){
        calculateGeneration();
    }
}

function calculateGeneration(){
    let currentYear = new Date().getFullYear();
    let yearOfBirth = currentYear - ageInput.value;

    let generations = [
        'Lost gen','The Greatest Generation','The Silent Generation',
        'Baby Boomers','Generation X','Millenials',
        'Generation Z','Generation Alpha','Generation Beta'
    ]

    function genMessage(i){
        return alert(`${nameInput.value}, your generation is: ${generations[i]}`);
    }
    
    if (yearOfBirth >= 1883 && yearOfBirth <= 1900) {
       genMessage(0);
    } else if (yearOfBirth >= 1901 && yearOfBirth <= 1927) {
       genMessage(1);
    } else if (yearOfBirth >= 1928 && yearOfBirth <= 1945) {
       genMessage(2);
    } else if (yearOfBirth >= 1946 && yearOfBirth <= 1964) {
       genMessage(3);
    } else if (yearOfBirth >= 1965 && yearOfBirth <= 1980) {
       genMessage(4);
    } else if (yearOfBirth >= 1981 && yearOfBirth <= 1996) {
       genMessage(5);
    } else if (yearOfBirth >= 1997 && yearOfBirth <= 2012) {
        genMessage(6);
    } else if (yearOfBirth >= 2013 && yearOfBirt <= 2024) {
        genMessage(7);
    } else if (yearOfBirth >= 2025 && yearOfBirth <= 2039) {
        genMessage(8);
    }
}

form.addEventListener('submit',()=>{
    let user = new User(nameInput.value,ageInput.value);
    user.getUserGeneration();
})