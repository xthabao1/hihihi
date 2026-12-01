var t1="Haha m đã bị vua Xuân Thành hack acc"
var t2="Haha sợ chưa em gái"
var l1=document.getElementById("l1")
var l2=document.getElementById("l2")
var pic=document.getElementById("pic")
function type(el,txt,speed,done){
var i=0
var timer=setInterval(function(){
i++
el.textContent=txt.slice(0,i)
if(i>=txt.length){clearInterval(timer);if(done)setTimeout(done,400)}
},speed)
}
function showpic(){
pic.classList.add("show")
setTimeout(function(){pic.classList.remove("show")},1500)
}
window.addEventListener("load",function(){
type(l1,t1,70,function(){
type(l2,t2,70,function(){
setTimeout(showpic,300)
})
})
})
