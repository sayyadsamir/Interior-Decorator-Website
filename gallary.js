
    //  ..............................................Input Box .........AbortController.apply....................................AbortController.apply.apply........


document.querySelector('#search_btn').addEventListener('click', function (e) {

    let inpval = document.querySelector('#searchInput').value.trim();

      let result = inpval.substring(0,1).toLocaleUpperCase() + inpval.substring(1).toLocaleLowerCase();

      console.log(result);
      

       let massage = '';

    let matchingImages = Array.from(document.querySelectorAll(`img[alt="${result}"]`));
    
    let staticBackdrop = document.getElementById('modalTitle')
 
    if (result === '') {
        massage = `Please enter a search value.`
    }

    else if (matchingImages.length > 0) {

        massage = `${matchingImages.length} Image Is Available For -  ${result}.`;

    } else {
        massage = `No images found "${result}".`;
    }

    staticBackdrop.innerText = massage;

    let myModal = new bootstrap.Modal(document.getElementById('staticBackdrop'));

    myModal.show();

})


// ....................................................................... Buttons ............................................................... 



document.querySelector('.all').addEventListener('click', function () {

    let alls = document.querySelectorAll('.image-group');

    alls.forEach((ele) => {
        ele.style.display = 'block'
    })

})


document.querySelector('.Glass').addEventListener('click', function () {

    let all_iamges = document.querySelectorAll('.image-group')

    all_iamges.forEach((ele) => {

        ele.style.display = 'none';

    })

    let glassimages = document.querySelectorAll('#glass');

    glassimages.forEach((ele) => {
        ele.style.display = 'block'
    })

    // document.querySelector('.images-container').style.display = 'flex';
});


document.querySelector('.Fan').addEventListener('click', function () {


    let fans = document.querySelectorAll('.image-group');

    fans.forEach((ele) => {

        ele.style.display = 'none'

    })

    let fanse = document.querySelectorAll('#fan')

    fanse.forEach((ele) => {

        ele.style.display = 'block'
    })

    // document.querySelector('.images-container').style.display = 'flex';

})


document.querySelector('.Chear').addEventListener('click', function () {

    let all_images = document.querySelectorAll('.image-group');

    all_images.forEach((ele) => {
        ele.style.display = 'none'
    })

    let Chear = document.querySelectorAll('#Chear');

    Chear.forEach((ele) => {
        ele.style.display = 'block'
    })
    // document.querySelector('.images-container').style.display = 'flex';


})

document.querySelector('.Kichen').addEventListener(('click'), function () {

    let all_iamges = document.querySelectorAll('.image-group');

    all_iamges.forEach((ele) => {
        ele.style.display = 'none'
    })

    let kichen = document.querySelectorAll('#Kichen');

    kichen.forEach((ele) => {
        ele.style.display = 'block'
    })

    // document.querySelector('.images-container').style.display = 'flex';

})

document.querySelector('.Beadroom').addEventListener('click', function () {

    let all_iamges = document.querySelectorAll('.image-group')

    all_iamges.forEach((ele) => {
        ele.style.display = 'none'
    })

    let Beadroom = document.querySelectorAll('#Beadroom');

    Beadroom.forEach((ele) => {
        ele.style.display = 'block'
    })

    // document.querySelector('.images-container').style.display = 'flex';
})

