let profiles = [

{
    name:"Shayan Raza",
    role:"Frontend Developer",
    image:"https://i.pravatar.cc/150?img=1",
    desc:"I build modern websites using HTML CSS and JavaScript."
},


{
    name:"Ali Ahmed",
    role:"React Developer",
    image:"https://i.pravatar.cc/150?img=2",
    desc:"I create fast and interactive React applications."
},


{
    name:"Ahmed Khan",
    role:"UI Designer",
    image:"https://i.pravatar.cc/150?img=3",
    desc:"I design beautiful user interfaces."
}

];


let index = 0;


let image = document.getElementById("image");
let name = document.getElementById("name");
let role = document.getElementById("role");
let desc = document.getElementById("desc");



function showProfile(){

    image.src = profiles[index].image;

    name.innerHTML = profiles[index].name;

    role.innerHTML = profiles[index].role;

    desc.innerHTML = profiles[index].desc;

}



document.getElementById("next").onclick=function(){

    index++;

    if(index >= profiles.length){

        index=0;

    }

    showProfile();

}



document.getElementById("prev").onclick=function(){

    index--;

    if(index < 0){

        index=profiles.length-1;

    }

    showProfile();

}