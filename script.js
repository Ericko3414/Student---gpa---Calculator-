const WORLD_SCALES = {
  africa: {
    kenya: { name: "Kenya (CUE 4.0 Scale)", max: 4.0, info: "Kenya (4.0): 70%+=A (4.0) | 60-69%=B (3.0) | 50-59%=C (2.0) | 40-49%=D (1.0) | <40%=E (0.0)", tiers: [{min:70,g:"A",p:4.0},{min:60,g:"B",p:3.0},{min:50,g:"C",p:2.0},{min:40,g:"D",p:1.0},{min:0,g:"E",p:0.0}] },
    uganda: { name: "Uganda (NCHE 5.0 Scale)", max: 5.0, info: "Uganda (5.0): 80%+=A (5.0) | 75-79%=B+ (4.5) | 70-74%=B (4.0) | 60-69%=C (3.0) | 50-59%=D (2.0) | <50%=F (0.0)", tiers: [{min:80,g:"A",p:5.0},{min:75,g:"B+",p:4.5},{min:70,g:"B",p:4.0},{min:60,g:"C",p:3.0},{min:50,g:"D",p:2.0},{min:0,g:"F",p:0.0}] },
    nigeria: { name: "Nigeria / Ghana (5.0 Scale)", max: 5.0, info: "West Africa (5.0): 70%+=A (5.0) | 60-69%=B (4.0) | 50-59%=C (3.0) | 45-49%=D (2.0) | 40-44%=E (1.0) | <40%=F (0.0)", tiers: [{min:70,g:"A",p:5.0},{min:60,g:"B",p:4.0},{min:50,g:"C",p:3.0},{min:45,g:"D",p:2.0},{min:40,g:"E",p:1.0},{min:0,g:"F",p:0.0}] },
    south_africa: { name: "South Africa (4.0 Equivalent)", max: 4.0, info: "South Africa (4.0 Conv.): 75%+=1st (4.0) | 70-74%=2:1 (3.7) | 60-69%=2:2 (3.0) | 50-59%=Pass (2.0) | <50%=Fail (0.0)", tiers: [{min:75,g:"1st",p:4.0},{min:70,g:"2:1",p:3.7},{min:60,g:"2:2",p:3.0},{min:50,g:"Pass",p:2.0},{min:0,g:"Fail",p:0.0}] }
  },
  americas: {
    usa_canada: { name: "USA & Canada (Standard 4.0)", max: 4.0, info: "US/Canada (4.0): 90%+=A (4.0) | 80-89%=B (3.0) | 70-79%=C (2.0) | 60-69%=D (1.0) | <60%=F (0.0)", tiers: [{min:90,g:"A",p:4.0},{min:80,g:"B",p:3.0},{min:70,g:"C",p:2.0},{min:60,g:"D",p:1.0},{min:0,g:"F",p:0.0}] },
    brazil_latam: { name: "Latin America (4.0 Conv.)", max: 4.0, info: "LATAM (4.0 Conv.): 90%+=A (4.0) | 80-89%=B (3.0) | 70-79%=C (2.0) | 60-69%=D (1.0) | <60%=F (0.0)", tiers: [{min:90,g:"A",p:4.0},{min:80,g:"B",p:3.0},{min:70,g:"C",p:2.0},{min:60,g:"D",p:1.0},{min:0,g:"F",p:0.0}] }
  },
  asia: {
    india: { name: "India (UGC 10.0 CGPA Scale)", max: 10.0, info: "India UGC (10.0): 90%+=O (10) | 80%+=A+ (9) | 70%+=A (8) | 60%+=B+ (7) | 50%+=B (6) | 40%+=P (4)", tiers: [{min:90,g:"O",p:10.0},{min:80,g:"A+",p:9.0},{min:70,g:"A",p:8.0},{min:60,g:"B+",p:7.0},{min:50,g:"B",p:6.0},{min:40,g:"P",p:4.0},{min:0,g:"F",p:0.0}] },
    china_japan: { name: "China / Japan / Korea (4.0)", max: 4.0, info: "East Asia (4.0): 90%+=A (4.0) | 80-89%=B (3.0) | 70-79%=C (2.0) | 60-69%=D (1.0) | <60%=F (0.0)", tiers: [{min:90,g:"A",p:4.0},{min:80,g:"B",p:3.0},{min:70,g:"C",p:2.0},{min:60,g:"D",p:1.0},{min:0,g:"F",p:0.0}] },
    middle_east: { name: "Saudi Arabia / UAE (4.0)", max: 4.0, info: "Middle East (4.0): 90%+=A (4.0) | 80-89%=B (3.0) | 70-79%=C (2.0) | 60-69%=D (1.0) | <60%=F (0.0)", tiers: [{min:90,g:"A",p:4.0},{min:80,g:"B",p:3.0},{min:70,g:"C",p:2.0},{min:60,g:"D",p:1.0},{min:0,g:"F",p:0.0}] }
  },
  europe: {
    uk: { name: "United Kingdom (Honours 4.0)", max: 4.0, info: "UK (4.0 Conv.): 70%+=1st (4.0) | 60-69%=2:1 (3.3) | 50-59%=2:2 (2.7) | 40-49%=3rd (2.0) | <40%=Fail (0.0)", tiers: [{min:70,g:"1st",p:4.0},{min:60,g:"2:1",p:3.3},{min:50,g:"2:2",p:2.7},{min:40,g:"3rd",p:2.0},{min:0,g:"Fail",p:0.0}] },
    eu_ects: { name: "EU / Germany / France (ECTS)", max: 4.0, info: "Europe ECTS (4.0): 90%+=A (4.0) | 80%+=B (3.5) | 70%+=C (3.0) | 60%+=D (2.0) | 50%+=E (1.0)", tiers: [{min:90,g:"A",p:4.0},{min:80,g:"B",p:3.5},{min:70,g:"C",p:3.0},{min:60,g:"D",p:2.0},{min:50,g:"E",p:1.0},{min:0,g:"F",p:0.0}] }
  },
  oceania: {
    australia_nz: { name: "Australia & NZ (7.0 Scale)", max: 7.0, info: "Australia (7.0): 85%+=HD (7.0) | 75-84%=D (6.0) | 65-74%=C (5.0) | 50-64%=P (4.0) | <50%=F (0.0)", tiers: [{min:85,g:"HD",p:7.0},{min:75,g:"D",p:6.0},{min:65,g:"C",p:5.0},{min:50,g:"P",p:4.0},{min:0,g:"F",p:0.0}] }
  }
};

function getCurrentScale() {
  const cont = document.getElementById("continentSelect").value;
  const country = document.getElementById("countrySelect").value;
  return WORLD_SCALES[cont][country];
}

function updateCountries() {
  const cont = document.getElementById("continentSelect").value;
  const countrySelect = document.getElementById("countrySelect");
  countrySelect.textContent = "";
  Object.entries(WORLD_SCALES[cont]).forEach(([key, val]) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = val.name;
    countrySelect.appendChild(opt);
  });
  applyCountryScale();
}

function applyCountryScale() {
  document.getElementById("scaleInfo").textContent = getCurrentScale().info;
  calculateGPA();
}

function addCourseRow(name = "", score = "", credits = 3) {
  const list = document.getElementById("courseList");
  const row = document.createElement("div");
  row.className = "course-row";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "e.g. Math 101";
  nameInput.value = name;

  const scoreInput = document.createElement("input");
  scoreInput.type = "number";
  scoreInput.className = "score-input";
  scoreInput.min = "0";
  scoreInput.max = "100";
  scoreInput.placeholder = "0-100";
  scoreInput.value = score;
  scoreInput.oninput = calculateGPA;

  const creditInput = document.createElement("input");
  creditInput.type = "number";
  creditInput.className = "credit-input";
  creditInput.min = "0.5";
  creditInput.step = "0.5";
  creditInput.value = credits;
  creditInput.oninput = calculateGPA;

  const gradeOut = document.createElement("input");
  gradeOut.type = "text";
  gradeOut.className = "grade-out";
  gradeOut.readOnly = true;
  gradeOut.placeholder = "-";
  gradeOut.style.cssText = "background:#f1f5f9; text-align:center; font-weight:600;";

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "btn btn-danger";
  delBtn.textContent = "X";
  delBtn.onclick = function() {
    row.remove();
    calculateGPA();
  };

  row.append(nameInput, scoreInput, creditInput, gradeOut, delBtn);
  list.appendChild(row);
}

function calculateGPA() {
  const scale = getCurrentScale();
  const rows = document.querySelectorAll("#courseList .course-row");
  let totalPoints = 0;
  let totalCredits = 0;

  rows.forEach(row => {
    const scoreVal = parseFloat(row.querySelector(".score-input").value);
    const credVal = parseFloat(row.querySelector(".credit-input").value);
    const gradeBox = row.querySelector(".grade-out");

    if (!isNaN(scoreVal) && !isNaN(credVal) && credVal > 0) {
      const match = scale.tiers.find(t => scoreVal >= t.min) || scale.tiers[scale.tiers.length - 1];
      gradeBox.value = match.g;
      totalPoints += match.p * credVal;
      totalCredits += credVal;
    } else {
      gradeBox.value = "-";
    }
  });

  const gpa = totalCredits > 0 ? (totalPoints / totalCredits) : 0;
  document.getElementById("gpaDisplay").textContent = gpa.toFixed(2) + " / " + scale.max.toFixed(2);
  document.getElementById("summaryText").textContent = totalCredits > 0
    ? "Total Credits: " + totalCredits + " | Scale: " + scale.name
    : "Enter your marks and credits above";
}

updateCountries();
addCourseRow("Unit 1", 76, 3);
addCourseRow("Unit 2", 65, 3);
addCourseRow("Unit 3", 82, 3);
calculateGPA();
