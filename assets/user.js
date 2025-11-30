
const users= document.getElementById('users')
const buttondata=document.getElementById('buttondata')


fetch('https://jsonplaceholder.typicode.com/users')
.then((res)=>res.json())
.then((respo)=>
   //  console.log(respo)
     respo.map((e)=>{
     const Div=document.createElement('div')
           Div.setAttribute('class','userdiv')
      
let img = document.createElement('img');
img.src = "https://cdn-icons-png.flaticon.com/512/9131/9131529.png";
img.style.width = "80px";
img.style.borderRadius = "50%";
img.style.marginBottom = "10px";

        const id=document.createElement('p')
        id.innerHTML=`${e.id}`
     

        const name=document.createElement('h3')
        name.innerHTML=`${e.name}`
         
        const username=document.createElement('h3')
        username.innerHTML=`${e.username}`

        const email=document.createElement('p')
        email.innerHTML=`${e.email}`
 
        const city=document.createElement('p')
        city.innerHTML=`${e.address.city}`
        
        const button=document.createElement('button')
        button.innerText=`show post`
        button.addEventListener('click', () => {
         localStorage.setItem('idd', JSON.stringify(e));
         window.location.href = 'showpost.html';
     });

     Div.append(img,id,username,name,email,city,button)
     users.append(Div)
})
)
const datauser =(e)=>{
     const id=e.parentElement.innerText[0]
     const iddata=JSON.stringify(id)
     localStorage.setItem('idd',iddata)
     window.location.href='showpost.html';
     
}

