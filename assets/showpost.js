
const post=document.getElementById('post')
const userdata=document.getElementById('userdata')

const data=JSON.parse(localStorage.getItem('idd'))
console.log(data.id)

const user=document.createElement('h2')
user.innerText=`${data.name}`
const email=document.createElement('p')
email.innerText=`${data.email}`
 const img= document.createElement('img');
img.src = "https://cdn-icons-png.flaticon.com/512/9131/9131529.png";
img.style.width = "60px";
img.style.borderRadius = "50%";
img.style.marginBottom = "10px";

debugger
userdata.append(img,user,email)


function showpost(id){
    debugger
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
    .then((res)=>res.json())
    .then((resp)=>
        // console.log(resp)
    resp.map((e)=>{
        const section=document.createElement('section')
                section.setAttribute('class','sectionshow')

        const title=document.createElement('h3')     
                title.innerText=`${e.title}`

        const body=document.createElement('p')     
                body.innerText=`${e.body}` 
                
         section.append(title,body)
         post.append(section)       
    })
)
}

showpost(data.id)