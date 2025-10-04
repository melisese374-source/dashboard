let sidebar = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");

toggle_sidebar.addEventListener("click", () => {
    let sidebarRight = window.getComputedStyle(sidebar).right;
    if (window.innerWidth > 767) {
        if (sidebarRight === "0px") {
            sidebar.style.right = "-250px";
            content.style.marginRight = "0"
        } else {
            sidebar.style.right = "0";
            content.style.marginRight = "250px";
        }
    } else {
        if (sidebarRight === "0px") {
            sidebar.style.right = "-250px";
           


        } else {
             sidebar.style.right = "0";

        }
    }

});



// toggle_sidebar.addEventListener("click",() => {
//     let sidebarWidth = window.getComputedStyle(sidebar).width;
//     if (sidebarWidth == "250px"){
//         sidebar.style.width = "0" ;
//         content.style.marginRight = "0" ;
//     }else {
//          sidebar.style.width = "250px" ;
//         content.style.marginRight = "250px" ;
//     }
// });



new DataTable('#example', {
    responsive: true,
    buttons: [
        {
            extend: 'copy',
            text: 'نسخ'

        },
        {
            extend: 'excel',
            text: 'إكسل'

        },
        {
            extend: 'pdf',
            text: 'ملف pdf'

        },
        {
            extend: 'print',
            text: 'طباعة'

        },
    ],
    layout: {
        topStart: 'buttons'
    }
});












// new DataTable('#example');


