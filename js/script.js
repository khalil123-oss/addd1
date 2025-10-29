const plusBtns = document.getElementsByClassName("fa-plus-circle");
const qtes = document.getElementsByClassName('quantity');
const minusBtns = document.getElementsByClassName('fa-minus-circle');
const likes = document.getElementsByClassName('fa-heart')
const d =document.getElementsByClassName('fa-trash-alt')
const car=document.getElementsByClassName('card-body')
const prices=document.getElementsByClassName('unit-price')

for (let i = 0; i < 3; i++) {
    plusBtns[i].addEventListener('click', function (params) {

        qtes[i].textContent = parseInt(qtes[i].textContent) + 1
        calculTotal()
    })


}
for (let i = 0; i < 3; i++) {
    minusBtns[i].addEventListener('click', function (params) {
        if (qtes[i].textContent > 0)
            qtes[i].textContent = parseInt(qtes[i].textContent) - 1
        calculTotal()
    })

}
for (let i = 0; i < 3; i++) {
    likes[i].addEventListener('click', function () {
        if (this.style.color == 'red') {
            this.style.color = 'black'
        } else {
            this.style.color = 'red'
        }

    })

}

for (let i = 0; i < car.length; i++) {
    
     d[i].addEventListener('click',function (params) {
        this.parentElement.parentElement.parentElement.parentElement.style.display ='none'
        calculTotal();
         
   })
    
}
function calculTotal(params) {
    let total=0
    for (let i =0 ; i<3;i++ ) {
       total+=prices[i].textContent.slice(0,-2)*parseInt(qtes[i].textContent)
        
    }
    document.querySelector(' .total').textContent= total.toString()+'$'
}


