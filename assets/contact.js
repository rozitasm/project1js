const usern=document.getElementById('username');
const email=document.getElementById('email');
const des=document.getElementById('describtion')
const butt=document.getElementById('button');
const userror=document.getElementById('erorruser');
const emailerror=document.getElementById('erroremail');
const errordes=document.getElementById('errordes')
let ajdata={}
let ardata=[]



function userfunc(){
let uv=usern.value;

if(uv.length<2){
    userror.innerText='You must complete this field'
}else{
    userror.innerText = '';
   ajdata.username=uv
}
}

usern.addEventListener('blur',userfunc)


function emailfunc(){
    let uv=email.value;
    
    if(uv.length<2){
        emailerror.innerText='You must complete this field'
    }else{
        emailerror.innerText = '';
       ajdata.email=uv
    }
    }
    
    email.addEventListener('blur',emailfunc)


    function desfunc(){
        let uv=des.value;
        
        if(uv.length<12){
            errordes.innerText='You must complete this field'
        }else{
            errordes.innerText = '';
           ajdata.des=uv
        }
        }
        
        des.addEventListener('blur',desfunc)
    
butt.addEventListener('click',function(){

    if(ajdata.username && ajdata.email && ajdata.dess){
        let newdata={
            username:ajdata.username,
            email:ajdata.email,
            describtion:ajdata.dess,
            
        }
            ardata.push(newdata)
            debugger
    }
    // debugger
    // ardata.push(ajdata)
    // console.log(ajdata)
})
