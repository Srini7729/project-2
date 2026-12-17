const STORAGE_KEY = "studentRecordsPortal.students";
const starterStudents = [
  { id: "1001", name: "Arun Kumar", email: "arun@example.com", course: "B.Tech Information Technology", age: 20 },
  { id: "1002", name: "Priya S", email: "priya@example.com", course: "B.Tech Computer Science", age: 21 },
  { id: "1003", name: "Kumar R", email: "kumar@example.com", course: "B.Tech Artificial Intelligence & Data Science", age: 19 }
];
function getStudents(){try{const saved=localStorage.getItem(STORAGE_KEY);return saved?JSON.parse(saved):starterStudents.slice()}catch{return starterStudents.slice()}}
function saveStudents(students){localStorage.setItem(STORAGE_KEY,JSON.stringify(students))}
function updateCount(){const el=document.getElementById("student-count");if(el)el.textContent=getStudents().length}
function renderStudents(filter=""){const table=document.getElementById("student-table");if(!table)return;const rows=getStudents().filter(s=>(s.name+" "+s.id+" "+s.course).toLowerCase().includes(filter.toLowerCase()));table.innerHTML="";rows.forEach(s=>{const tr=document.createElement("tr");[s.id,s.name,s.email,s.course,s.age].forEach(value=>{const td=document.createElement("td");td.textContent=value;tr.appendChild(td)});table.appendChild(tr)});const empty=document.getElementById("empty-message");if(empty)empty.hidden=rows.length>0}
const form=document.getElementById("student-form");if(form){form.addEventListener("submit",event=>{event.preventDefault();const data=Object.fromEntries(new FormData(form).entries());data.id=data.id.trim();data.name=data.name.trim();data.email=data.email.trim();data.age=Number(data.age);const students=getStudents();if(students.some(s=>s.id===data.id)){document.getElementById("form-message").textContent="This Student ID already exists. Please use a different ID.";return}students.push(data);saveStudents(students);document.getElementById("form-message").textContent="Student registered successfully!";form.reset();updateCount()})}
const search=document.getElementById("student-search");if(search)search.addEventListener("input",()=>renderStudents(search.value));
const contactForm=document.getElementById("contact-form");if(contactForm)contactForm.addEventListener("submit",event=>{event.preventDefault();document.getElementById("contact-message").textContent="Thank you! This demo form is ready, but sending messages requires a backend or email service.";contactForm.reset()});
renderStudents();updateCount();