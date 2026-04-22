// function getApi(){
//     var xhttps = new XMLHttpRequest;
//     xhttps.onreadystatechange = function(){
//         if(this.readyState ==4 && this.status ==200){
//             var ahmed = this.responseText;
//             var ali = JSON.parse(ahmed);
//             var data = ali.products;
//             var myText="";
//             for(var i=0; i<data.length; i++){
//         var cartoona = `
        
//                            <div class="col-md-4 text-center" >
//                                <img src="${data[i].images[0]}" style="height:350px" class="w-100">
//                                <h2>${data[i].title}</h2>
//                                <h5>${data[i].category}</h5>
//                                <h5>${data[i].price}$</h5>
//                             </div>
        
//                         ` ;
//              myText = myText + cartoona;
//         }
//              document.querySelector(".test").innerHTML= myText;

//         }
//     }

//     xhttps.open("GET","https://dummyjson.com/products",true);
//     xhttps.send();

// }
// getApi()

//===================================================================
//===================================================================
//===================================================================
// Secound way ===> fetch then


    fetch('https://forkify-api.jonas.io/api/v2/recipes?search=pizza')
        .then(function (ahmed) {
            return ahmed.json()
        })
        .then(function (mohamed) {
            var data = mohamed.data.recipes;
            var myText ="";

              for(var i=0; i<data.length; i++){
        var cartoona = `
        
                           <div class="col-md-4 text-center" >
                               <img src="${data[i].image_url}" style="height:350px" class="w-100">
                               <h2>${data[i].title}</h2>
                               <h5>${data[i].publisher}</h5>
                               
                            </div>
        
                        ` ;
             myText = myText + cartoona;
    }

                document.querySelector(".test").innerHTML= myText;
})()
//======================================================================
//======================================================================
//======================================================================

// third way 

// async function getApi() {

//     var ahmed = await fetch('https://dummyjson.com/products');
//     var ali = await ahmed.json();
//     var data = ali.products;
    
//     var myText="";
//     for(var i=0; i<data.length; i++){
//         var cartoona = `
        
//                            <div class="col-md-4 text-center" >
//                                <img src="${data[i].images[0]}" style="height:350px" class="w-100">
//                                <h2>${data[i].title}</h2>
//                                <h5>${data[i].category}</h5>
//                                <h5>${data[i].price}$</h5>
//                             </div>
        
//                         ` ;
//              myText = myText + cartoona;
//     }

//                 document.querySelector(".test").innerHTML= myText;
// }
// getApi()