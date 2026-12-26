const desc   =document.getElementById('desc');
const amount =document.getElementById('amount');
const addbtn =document.getElementById('add-btn');
const  resetbtn=document.getElementById('reset');
addbtn.addEventListener('click',()=>{
    const description =desc.value
    const val =amount.value
    const  li = document.createElement('li');
    li.innerText=description+'-'+val;
    total+=Number(val);
    console.log(total);
    document.getElementById('total').innerText='Total:' +total
    document.body.appendChild(li);

})
resetbtn.addEventListener('click',()=>{
    desc.value="";
    amount.value="";
})

let total=0;
