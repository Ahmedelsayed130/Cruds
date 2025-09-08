let title=document.getElementById('title');
let price=document.getElementById('price');
let taxes=document.getElementById('taxes');
let ads=document.getElementById('ads');
let discount=document.getElementById('discount');
let total=document.getElementById('total');
let count=document.getElementById('count');
let catagory=document.getElementById('category');
let submit =document.getElementById('submit');
let mood = 'Create';
let hel;

/* get Total */
function getotal()
{
    if(price.value !=""){
        let result = (+ price.value + +taxes.value +
             + ads.value ) - + discount.value; 
             total.innerHTML=result      
        total.style.background= 'Green';
    }else{
        total.style.background='red';
        total.innerHTML="";
    }
};
let Datapro;
if( localStorage.product != null){
    Datapro= JSON.parse(localStorage.product);
}else{
    Datapro=[];
}


submit.onclick= function(){
    let newPro ={  
        title:title.value,
        price:price.value, taxes: taxes.value,
        ads: ads.value, discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        catagory: catagory.value
    }

    if(title.value !="" && price.value !="" && catagory.value!="" && newPro.count<100)
        {
               if(mood==="Create"){

        if(newPro.count > 1 ){
            
        for(let i=0; i< newPro.count;i++){
                Datapro.push(newPro);
        };
    }else{
        Datapro.push(newPro);
    };
                }else{
    Datapro[hel]= newPro;
    count.style.display='block'
 }
    ClearData();


 }


   
    localStorage.setItem('product',  JSON.stringify(Datapro)  )
    showDate();
}

/* Cleare  inputs */

function ClearData(){
    title.value ='';
    taxes.value ='';
    ads.value ='';
    price.value ='';
    discount.value ='';
    total.innerHTML ='';
    count.value ='';
    catagory.value ='';
};

/* Reade */

function showDate(){
    getotal();
        let table ="";

    for(let i =0; i < Datapro.length; i++){
        table += ` <tr>
                        <td>${i}</td>
                        <td>${Datapro[i].title}</td>
                        <td>${Datapro[i].price}</td>
                        <td>${Datapro[i].ads}</td>
                        <td>${Datapro[i].discount}</td>
                        <td>${Datapro[i].total}</td>
                        <td>${Datapro[i].catagory}</td> 
                        <td> <button onclick='updateDate(${i})' id ="update">update</button></td>

                        <td> <button onclick='deleteDate(${i})' id ="delete">delete</button></td>
                        
                    </tr>
                    `

    }
    document.getElementById("tbody").innerHTML=table;
    let btnDelet= document.getElementById('deleteAll')

    if(Datapro.length>0){
        btnDelet.innerHTML = 
        ` <button onclick= "deleteAll()" >Delete All (${Datapro.length})</button>
        

`

    }else{
    btnDelet.innerHTML = "";

    }


}
showDate();


/* delete */
function deleteDate(i){
Datapro.splice(i,1);
localStorage.product = JSON.stringify(Datapro);
showDate();


}

function deleteAll(){
    localStorage.clear();
    Datapro.splice(0)
    showDate();
}

function updateDate(i){
    title.value = Datapro[i].title;
    price.value = Datapro[i].price;
    taxes.value = Datapro[i].taxes;
    ads.value = Datapro[i].ads;
    discount.value = Datapro[i].discount;
    catagory.value = Datapro[i].catagory;
    getotal();
    count.style.display="none";
    submit.innerHTML="Update";
    mood='Update';
    hel=i;
    scroll({
        top: 0, behavior:"smooth"

    })
}

/* search */
let searchMood = 'title';

function getSearchMood(id)
{
    let search= document.getElementById('search');
    if(id =='searchtitle'){
        searchMood = 'title';
        search.placeholder ='Search by Title'
    }else{
        searchMood ='category'
        search.placeholder =' Search by Category'

    }
    search.focus();
    search.value="";
    showDate();

};

function searchDate(value){
    let table= '';

    if(searchMood=="title"){
        for(let i= 0; i < Datapro.length; i++){
            if(Datapro[i].title.includes(value)){

                 table += ` <tr>
                        <td>${i+1}</td>
                        <td>${Datapro[i].title}</td>
                        <td>${Datapro[i].price}</td>
                        <td>${Datapro[i].ads}</td>
                        <td>${Datapro[i].discount}</td>
                        <td>${Datapro[i].total}</td>
                        <td>${Datapro[i].catagory}</td> 
                        <td> <button onclick='updateDate(${i})' id ="update">update</button></td>

                        <td> <button onclick='deleteDate(${i})' id ="delete">delete</button></td>
                        
                    </tr>
                    `

            }
        }

    }
    else{
         for(let i= 0; i < Datapro.length; i++){
            if(Datapro[i].catagory.includes(value)){

                 table += ` <tr>
                        <td>${i}</td>
                        <td>${Datapro[i].title}</td>
                        <td>${Datapro[i].price}</td>
                        <td>${Datapro[i].ads}</td>
                        <td>${Datapro[i].discount}</td>
                        <td>${Datapro[i].total}</td>
                        <td>${Datapro[i].catagory}</td> 
                        <td> <button onclick='updateDate(${i})' id ="update">update</button></td>

                        <td> <button onclick='deleteDate(${i})' id ="delete">delete</button></td>
                        
                    </tr>
                    `

            }
        }


    }
        document.getElementById("tbody").innerHTML=table;

}
/* Clean date */