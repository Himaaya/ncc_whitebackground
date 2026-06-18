const spots = document.querySelectorAll(".spot");
const zoomBox = document.querySelector(".zoomBox");
const zoomView = document.getElementById("zoomView");
const title = document.getElementById("title");
const img = document.getElementById("mainImage");

/* ZOOM DATA */
const data = {
    cap:{x:50,y:8,z:900},
    plume:{x:50,y:2,z:1200},
    capbadge:{x:50,y:12,z:1100},

    collar:{x:50,y:14,z:1300},

    badge:{x:45,y:27,z:1200},
    nameplate:{x:42,y:30,z:1600},
    medal:{x:50,y:34,z:1500},
    button1:{x:50,y:28,z:2000},
    button2:{x:50,y:33,z:2000},

    epL:{x:38,y:18,z:1200},
    epR:{x:65,y:20,z:900},
    rank:{x:65,y:18,z:1300},
    patch:{x:65,y:25,z:900},
    lanyard:{x:62,y:30,z:800},

    belt:{x:50,y:46,z:1000},
    buckle:{x:50,y:46,z:1600},
    pouch:{x:62,y:48,z:900},
    sash:{x:58,y:45,z:700},

    shirt:{x:50,y:30,z:500},
    trouser:{x:50,y:65,z:500},

    shoes:{x:50,y:92,z:900},

    chestBadge:{x:52,y:26,z:1300},
    socks:{x:50,y:90,z:1200},
    shoulderCord:{x:60,y:28,z:800}
};

/* PRODUCT LINKS */
const links = {

    cap: "http://ncc.kggeniuslabs.com/barret-cap-dlx-jrc-6-1-2.html",
    plume: "http://ncc.kggeniuslabs.com/ncc-pom-pom.html",
    capbadge: "http://ncc.kggeniuslabs.com/tnstc-capbadge.html",

    collar: "http://ncc.kggeniuslabs.com/ncc-scarf.html",

    badge: "http://ncc.kggeniuslabs.com/scout-cap-badge.html",
    chestBadge: "http://ncc.kggeniuslabs.com/customs-chest-badge.html",

    medal: "http://ncc.kggeniuslabs.com/police-medal.html",

    nameplate: "http://ncc.kggeniuslabs.com/name-plate.html",

  

    epL: "http://ncc.kggeniuslabs.com/ncc-s-pad.html",
    epR: "http://ncc.kggeniuslabs.com/ncc-s-pad.html",

    

    lanyard: "http://ncc.kggeniuslabs.com/ncc-lanyard-ii-year.html",

    shoulderCord: "http://ncc.kggeniuslabs.com/ncc-lanyard-ii-year.html",

    belt: "http://ncc.kggeniuslabs.com/belt-leather.html",
    buckle: "http://ncc.kggeniuslabs.com/ncc-plate-buckles.html",
    pouch: "http://ncc.kggeniuslabs.com/pistal-pouch-blk.html",
    sash: "http://ncc.kggeniuslabs.com/ncc-kamarband-scarf-ncc.html",

    shirt: "http://ncc.kggeniuslabs.com/ncc-shirt-pant.html",
    Trouser: "http://ncc.kggeniuslabs.com/ncc-pant.html",

    shoes: "http://ncc.kggeniuslabs.com/hillson-safety-shoe-u.html",
    socks: "http://ncc.kggeniuslabs.com/socks-jally.html"
};

/* SHOW ZOOM */
function zoom(key,name){

    const p=data[key];

    zoomBox.classList.add("active");
    title.innerText=name;

    zoomView.style.backgroundImage=`url(${img.src})`;
    zoomView.style.backgroundSize=p.z+"%";
    zoomView.style.backgroundPosition=`${p.x}% ${p.y}%`;
}

/* EVENTS */
spots.forEach(spot=>{

    /* Hover */
    spot.addEventListener("mouseenter",()=>{

        zoom(
            spot.dataset.key,
            spot.dataset.name
        );

    });

    /* Click */
    spot.addEventListener("click",()=>{

        const key=spot.dataset.key;

        if(links[key]){
            window.location.href=links[key];
        }

    });

});

/* Hide Zoom */
document.addEventListener("mouseleave",()=>{

    zoomBox.classList.remove("active");

});