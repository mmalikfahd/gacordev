//  array object

const project = [
    {
        title:"Kalkulator Zakat Emas",
        description:"Aplikasi web interaktif untuk menghitung zakat emas secara cepat dan akurat. Dilengkapi dengan fitur riwayat perhitungan yang tersimpan menggunakan localStorage.",
        image: "img/kalkulator.jpg",
        tags:["HTML","CSS", "JavaScript", "LocalStorage"],
        links:"https://github.com/mmalikfahd/kalkulator-zakat-emas.git",
    },
    {
    title: "Lampu Merah",
    description: "Simulasi lampu lalu lintas interaktif yang membantu pengguna memahami alur pergantian warna lampu, waktu setiap warna, dan fungsi lampu lalu lintas.",
    image: "img/lampu.jpg",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    link: "https://github.com/mahirdev/belajar-javascript/zakat-emas",
  },
   {
    title: "Portofolio",
    description: "Website portofolio personal yang menampilkan berbagai project dan kemampuan sebagai web developer. Menggunakan desain minimalis, tata letak responsif, dan interaksi smooth.",
    image: "img/coding.jpg",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    link: "https://www.figma.com/design/Ky9nOLYOFp8DaIkxrtlemG/work-malik?node-id=282-15&t=P5YR5ctE6Q9r60xO-0",
  },
   {
         title: "Kalkulator",
        description: "Aplikasi web sederhana untuk menghitung angka dengan cepat dan akurat. Cocok untuk latihan JavaScript dan manipulasi DOM.",
        image: "img/calaculatornonzakat.jpg",
        tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        link: "https://github.com/mmalikfahd/kalkulator-zakat-emas.git",
    },
    {
        title: "Youtube",
        description: "Akun YouTube saya yang berisi proyek sekolah, tutorial, dan konten kreatif untuk belajar pengembangan web.",
        image: "img/yt2.jpg",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://github.com/mahirdev/belajar-javascript/zakat-emas",
    },
    {
        title: "Diniyah",
        description: "Berbagai proyek untuk tugas Diniyah, menampilkan tugas dan materi edukatif secara terstruktur.",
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