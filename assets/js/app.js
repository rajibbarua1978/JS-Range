let priceInput = document.querySelector('.priceInput')
let rangeSliderHeading = document.querySelector('#rangeSlider h2')


priceInput.addEventListener('input', ()=>{
    rangeSliderHeading.innerText = priceInput.value
})