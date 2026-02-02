//  array object

const project = [
    {
        title:"Kalkulator Zakat Emas",
        description:"An interactive web app to calculate gold zakat quickly and accurately. It includes a calculation history saved using localStorage.",
        image: "img/kalkulator.jpg",
        tags:["HTML","CSS", "JavaScript", "LocalStorage"],
        link:"https://github.com/mmalikfahd/kalkulator-zakat-emas.git",
    },
    {
    title: "Lampu Merah",
    description: "An interactive traffic light simulation that helps users understand how the lights change, the time for each color, and the function of traffic lights.",
    image: "img/lampu.jpg",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    link: "https://github.com/mmalikfahd/kalkulator-zakat-emas/tree/main/trafic-light",
  },
   {
    title: "English Project",
    description: "An English project (short movie, poster, and mind map) for school tasks that shows creativity in using English.",
    image: "img/english.jpg",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    link: "https://drive.google.com/drive/folders/1Hk3aofFSfnyrEv6EvJWur4lo9sjh1DMV",
  },
   {
         title: "Kalkulator",
        description: "A simple web app to calculate numbers quickly and correctly. Good for practicing JavaScript and DOM use.",
        image: "img/calaculatornonzakat.jpg",
        tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        link: "https://github.com/mmalikfahd/kalkulator-zakat-emas.git",
    },
    {
        title: "Youtube",
        description: "My YouTube account that contains school projects, tutorials, and creative content for learning web development.",
        image: "img/yt2.jpg",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://github.com/mahirdev/belajar-javascript/zakat-emas",
    },
    {
        title: "Diniyah",
        description: "Various projects for Diniyah tasks, showing assignments and learning materials in a clear and organized way..",
        image: "img/deen.jpg",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://drive.google.com/drive/folders/1TYh3-5PLHGJRODPWqCFByFdHq0UnVmPg",
    },
];

const projectlist = document.getElementById("project-list");

for (let i = 0;i <project.length; i++){
    let project1 = project[i];

    let card = document.createElement("div");
    card.className = "card";

    let title = document.createElement("h2");
    title.textContent = project1.title;

    let description = document.createElement("p")
    description.textContent = project1.description;

    let img = document.createElement("img")
    img.src = project1.image;
    img.className = "image";

    let imglink = document.createElement("a")
    imglink.textContent = "Click";
    imglink.className = "link-projects";
    imglink.target = "blank";
    imglink.href = project1.link;

    projectlist.appendChild(card)
    card.appendChild(img)
    card.appendChild(title)
    card.appendChild(description)
    card.appendChild(imglink)

};
 


// mode dark and light

// Initialize feather icons
feather.replace();  

const themekey = "theme"
let body = document.body;
let tombol = document.getElementById("theme-toggle-checkbox");


function setMode(mode) {
    if (mode === "light") {
        body.classList.add("light")
        localStorage.setItem(themekey, "light");
    } else {
        body.classList.remove("light");
        localStorage.setItem(themekey, "dark")
    }
}

tombol.addEventListener("change", function(){
   document.body.classList.toggle("light-mode", this.checked);
   if (this.checked){
    setMode("light");
   } else {
    setMode("dark");
   }    
});

const mode = localStorage.getItem(themekey)
if (mode === "light"){
    setMode("light");
} else {
    setMode("dark");
};


// Hamburger menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  // Ganti icon menu ↔ x
  hamburger.innerHTML = navMenu.classList.contains("active")
    ? '<i data-feather="x"></i>'
    : '<i data-feather="menu"></i>';

  feather.replace();
});

