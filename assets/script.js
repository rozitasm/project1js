
const data=document.getElementById('data');
const section2=document.getElementById('section2');
const category=document.getElementById('category');
const nodata=document.getElementById('nodata')
const Ul=document.getElementById('submenu')
let loader=document.getElementsByClassName('loader')[0]


fetch(`https://dummyjson.com/products/categories`).
then((Respons)=> Respons.json()
).then((respo)=>{
    console.log(respo)
    respo.map((e)=>{
        
      let li=document.createElement('li')
            li.setAttribute('data-category',`${e.name}`)
            
            li.innerText=`${e.name}`
            Ul.append(li)
    })
})
Ul.addEventListener('click',function(e){
   
    showdata(e.target.getAttribute('data-category'))
    loader.style.display = 'flex';

})
// Ul.addEventListener('hover',function(e){
   
//     showdata(e.target.getAttribute('data-category'))
//     loader.style.display = 'flex';

// })



function nodataa(){
    nodata.style.display='block'
    nodata.innerHTML = `
        <img src="assets/55024599_9264885.jpg" alt="No Data">
    `;
}

function showdata(category){
    
    data.innerHTML='';
    nodata.innerText='';
    nodata.style.display='none'
    
    fetch(`https://dummyjson.com/products/category/${category}`).
then((Response)=> Response.json()
).then((resp)=>{
    console.log(resp)
    
    if(resp.products.length>0){
    resp.products.map((e)=>{

        
        let Div=document.createElement('div')
            Div.classList.add('prdct')

        let title=document.createElement('h2')
            title.innerText=`${e.title}`
            let brand=document.createElement('h3')
            if(e.brand===undefined){
                brand.innerText==''
            }else{
        
             brand.innerText=`${e.brand}`
            }
        let des=document.createElement('p')
            des.innerText=`${e.description}`
        let img=document.createElement('img')

          img.src=e.images[0]
        let cat=document.createElement('h5')
            cat.innerText=`${e.category}`
        let price=document.createElement('button')
             price.innerText=`${e.price}$`

      

      Div.append(title,img,brand,des,cat,price)
      data.append(Div)
      loader.style.display = 'none';
    })
}else{
    
  nodataa()
    loader.style.display = 'none';
}
})


}
