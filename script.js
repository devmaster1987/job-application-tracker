const jobForm = document.getElementById("jobForm");

const companyInput = document.getElementById("company");
const positionInput = document.getElementById("position");
const dateInput = document.getElementById("date");
const statusInput = document.getElementById("status");

const jobList = document.getElementById("jobList");

const searchInput = document.getElementById("search");
const filterInput = document.getElementById("filter");


let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

let editId = null;





// Add / Update Job

jobForm.addEventListener("submit", function(e){

    e.preventDefault();


    const job = {

        id: Date.now(),

        company: companyInput.value,

        position: positionInput.value,

        date: dateInput.value,

        status: statusInput.value

    };



    if(editId){

        jobs = jobs.map(item => {

            if(item.id === editId){

                return {
                    ...item,
                    company: companyInput.value,
                    position: positionInput.value,
                    date: dateInput.value,
                    status: statusInput.value
                };

            }

            return item;

        });


        editId = null;


    }
    else{

        jobs.push(job);

    }



    saveJobs();

    renderJobs();

    jobForm.reset();


});








// Display Jobs

function renderJobs(){


    jobList.innerHTML = "";


    const searchText =
    searchInput.value.toLowerCase();


    const filterStatus =
    filterInput.value;



    const filteredJobs =
    jobs.filter(job => {


        const matchSearch =

        job.company
        .toLowerCase()
        .includes(searchText)

        ||

        job.position
        .toLowerCase()
        .includes(searchText);



        const matchFilter =

        filterStatus === "All"

        ||

        job.status === filterStatus;



        return matchSearch && matchFilter;


    });





    filteredJobs.forEach(job => {



        const div =
        document.createElement("div");


        div.className = "job-card";



        div.innerHTML = `

        <div class="job-info">

            <h3>${job.position}</h3>

            <p>
            🏢 ${job.company}
            </p>

            <p>
            📅 ${job.date}
            </p>

            <span class="status ${job.status}">
            ${job.status}
            </span>

        </div>


        <div class="actions">

            <button 
            class="edit"
            onclick="editJob(${job.id})">
            Edit
            </button>


            <button 
            class="delete"
            onclick="deleteJob(${job.id})">
            Delete
            </button>


        </div>

        `;



        jobList.appendChild(div);


    });



    updateStats();


}








// Delete Job

function deleteJob(id){


    jobs =
    jobs.filter(job => job.id !== id);


    saveJobs();

    renderJobs();


}








// Edit Job

function editJob(id){


    const job =
    jobs.find(item => item.id === id);



    companyInput.value =
    job.company;


    positionInput.value =
    job.position;


    dateInput.value =
    job.date;


    statusInput.value =
    job.status;



    editId = id;


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


}








// Save Local Storage

function saveJobs(){


    localStorage.setItem(
        "jobs",
        JSON.stringify(jobs)
    );


}








// Dashboard Stats

function updateStats(){


    document.getElementById("totalJobs")
    .innerText =
    jobs.length;



    document.getElementById("interviewJobs")
    .innerText =

    jobs.filter(job => 
    job.status === "Interview"
    ).length;




    document.getElementById("selectedJobs")
    .innerText =

    jobs.filter(job => 
    job.status === "Selected"
    ).length;





    document.getElementById("rejectedJobs")
    .innerText =

    jobs.filter(job => 
    job.status === "Rejected"
    ).length;



}








// Search

searchInput.addEventListener(
"input",
renderJobs
);



// Filter

filterInput.addEventListener(
"change",
renderJobs
);







// Initial Load

renderJobs();