function showWelcome() {
    alert("Welctome to paradise!");
}

function goodMorning() {
    alert("Good araw para sa everyone");
}

function goodAfternoon() {
    alert("Magandang Afternoon for every tao");
}

function goodNight() {
    alert("Sleepwell");
}

function specialMessage() {
    alert("Eto ang message mo!");
}

// User info
function getName() {
    let name = prompt("What is your Name: ");
    if (name) {
        document.getElementById("nameResult").innerText = "Hello po  " + name + " ang lofet mo";
    }
}

function calculateAge() {
    let input = prompt("What is your Birthday bhie? ");
    if (input) {
        let age;
        // If user types only a year
        if (/^\d{4}$/.test(input)) {
            age = new Date().getFullYear() - parseInt(input);
        // IF user types full date.
        } else {
            let birthDate = new Date(input);
            if (!isNaN(birthDate)) {
                let today = new Date();
                age = today.getFullYear() - birthDate.getFullYear();

                if (
                    today.getMonth() < birthDate.getMonth() ||
                    (today.getMonth() === birthDate.getMonth() &&
                        today.getDate() < birthDate.getDate())
                ) {
                    age--;
                }
            }
        }
        if (age) {
            document.getElementById("ageResult").innerText = "Ikaw ay " + age + " ,mabuhay ka hanngat gusto mo!";
        } else {
            document.getElementById("ageResult").innerText = "Invalid input.";
        }
    }
}

// Get profile
function getProfile() {
    let fname = prompt("First Name: ");
    let lname = prompt("Last Name: ");
    let hobby = prompt("Hobby: ");
    let food = prompt("Fave food: ");
    document.getElementById("profileResult").innerText =
        "Name: " + fname + " " + lname + " | Hobby: " + hobby + " | Fave Food: " + food;
}

// Permission
function askPermission() {
    let answer = confirm("May I change the page bg-color")
    if (answer) {
        document.body.style.backgroundColor = "pink";
    } else {
        alert("Keep it as is, no problem!");
    }
}
function changeText() {
    document.getElementById("changeText").innerText = "Eto na yun oh!";
}

function resetText() {
    document.getElementById("resetText").innerText = "Default Text to boii!";
}

function simpleCalc() {
    let a = parseInt(prompt("Enter first number: "));
    let b = parseInt(prompt("Enter second number: ")); 
    if(!isNaN(a) && !isNaN(b)) {
        let result = a + b;
        document.getElementById("calcResult").innerText = a + " + " + b + " = " + result;
    }
}