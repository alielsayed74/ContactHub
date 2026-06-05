var inputName = document.getElementById('name')
var inputPhone = document.getElementById('phone')
var inputMail = document.getElementById('email')
var inputAddress = document.getElementById('address')
var inputGroup = document.getElementById('group')
var inputCheck1 = document.getElementById('fav')
var inputCheck2 = document.getElementById('emerg')
var searchContact = document.getElementById('exampleFormControlInput1')
var mainBtn = document.getElementById('main')
var secondBtn = document.getElementById('second')
var outer = document.getElementById('outer')
var favEmpty = document.getElementById('favEmpty')
var emerEmpty = document.getElementById('emerEmpty')
// console.log(inputGroup ,inputName, inputPhone, inputAddress);
var myContacts =[]

if(localStorage.getItem('contacts')!=null){
    myContacts = JSON.parse(localStorage.getItem('contacts'));
    display();
}

function addOne(){
    
    if( validateAll(inputName) && validateAll(inputPhone) && validateAll(inputMail)){
    var contact = {
        Name: inputName.value,
        Phone: inputPhone.value,
        Mail: inputMail.value,
        Address: inputAddress.value,
        Group: inputGroup.value,
        favo: inputCheck1.checked, 
        emerge: inputCheck2.checked
    }
    for(var i=0; i<myContacts.length; i++){
        if(inputPhone.value==myContacts[i].Phone)
        {
            Swal.fire({
                icon: "error",
                title: "Duplicate Phone Number",
                text: `This Number is Already Exist for: ${myContacts[i].Name}`
            });
            return
        }
    }
    myContacts.push(contact)
    localStorage.setItem("contacts", JSON.stringify(myContacts))
    // console.log(myContacts[0].favo);
    display()
    clearInputs()
    }
}
// console.log('ellol '+myContacts.length);
function display(){
    var favnumber=0 ;
    var emergnumber=0;
    var total=0;
    if(myContacts.length==0)
        {
            outer.classList.remove('d-none')
            document.getElementById('dis').innerHTML = " "
            document.getElementById('leftFav').innerHTML = " "
            document.getElementById('leftEmer').innerHTML = " "
            document.getElementById('total').innerHTML = total
            document.getElementById('yourContacts').innerHTML = total
            document.getElementById('favnumber').innerHTML = favnumber
            document.getElementById('emergnumber').innerHTML = emergnumber
            favEmpty.classList.remove('d-none')
            emerEmpty.classList.remove('d-none')

        }
    else{
    var cartona = ''
    var cartona2 = ''
    var cartona3 = ''
    var avatarColors = ["#4e73df", "#1cc88a", "#36b9cc", "#f6c23e", "#e74a3b", "#5a5c69", "#6f42c1", "#fd7e14"]
    for(var i=0; i<myContacts.length; i++)
    {
        var randomColor = avatarColors[Math.floor(Math.random() * avatarColors.length)]
        total++;
        if(myContacts[i].favo){
            favnumber++;
            cartona2+=`<div class="card mini-contact-card border-0 shadow-sm p-2 mx-auto">
                        <div
                            class="fav-emerg d-flex align-items-center justify-content-between w-100 rounded-3 p-2">
                            <div class="d-flex align-items-center gap-3">
                                <div
                                    class="avatar-box d-flex align-items-center justify-content-center text-white fw-bold fs-4" style="background-color: ${randomColor};">
                                    ${(myContacts[i].Name[0]).toUpperCase()}
                                </div>
                                <div>
                                    <h3 class="fw-bold mb-1 h6">${myContacts[i].Name}</h3>
                                    <span class="text-muted fs-7">${myContacts[i].Phone}</span>
                                </div>
                            </div>
                            <button type="button"
                                class="btn-call1 border-0 p-0 d-flex align-items-center justify-content-center">
                                <a href="tel:${myContacts[i].Phone}"><i
                                        class="fa-solid fa-phone text-success fs-6"></i></a>
                            </button>
                        </div>
                    </div>`
        }
        if(favnumber==0){
           favEmpty.classList.remove('d-none')
        }else{
            favEmpty.classList.add('d-none')}
        if(myContacts[i].emerge){
            emergnumber++;
            cartona3+=`<div class="card mini-contact-card border-0 shadow-sm p-2 mx-auto">
                                <div
                                    class="fav-emerg fav-emerg2 d-flex align-items-center justify-content-between w-100 rounded-3 p-2">
                                    <div class="d-flex align-items-center gap-3">
                                        <div
                                            class="avatar-box d-flex align-items-center justify-content-center text-white fw-bold fs-4" style="background-color: ${randomColor};">
                                            ${(myContacts[i].Name[0]).toUpperCase()}
                                        </div>
                                        <div>
                                            <h3 class="fw-bold mb-1 h6">${myContacts[i].Name}</h3>
                                            <span class="text-muted fs-7">${myContacts[i].Phone}</span>
                                        </div>
                                    </div>
                                    <button type="button"
                                        class="btn-call1 btn-call2 border-0 p-0 d-flex align-items-center justify-content-center">
                                        <a href="tel:${myContacts[i].Phone}"><i
                                                class="fa-solid fa-phone text-success fs-6"></i></a>
                                    </button>
                                </div>
                            </div>`
        }
        if(emergnumber==0){
           emerEmpty.classList.remove('d-none')
        }else{
            emerEmpty.classList.add('d-none')}
        outer.classList.add('d-none')
        cartona+=
                `<div class="col-md-6">
                    <!-- card -->
                    <div class="contact-card border-0 shadow-sm mx-auto">
                        <div class="card-body p-4 pb-3">
                            <div class="d-flex align-items-start gap-3">
                                <div class="position-relative">
                                    <div
                                        class="avatar d-flex align-items-center justify-content-center rounded-3 text-white fw-medium fs-5" style="background-color: ${randomColor};">
                                        ${(myContacts[i].Name[0]).toUpperCase()}
                                    </div>`
                                    if(myContacts[i].favo){
                                    cartona+=
                                    `<span id="stardis-${i}"
                                        class="star position-absolute translate-middle fit-size bg-warning text-white rounded-circle d-flex align-items-center justify-content-center border border-2 border-white">
                                        <i class="fa-solid fa-star size"></i>
                                    </span>`}
                                    else{
                                    cartona+=
                                    `<span id="stardis-${i}"
                                        class="d-none star position-absolute translate-middle fit-size bg-warning text-white rounded-circle d-flex align-items-center justify-content-center border border-2 border-white">
                                        <i class="fa-solid fa-star size"></i>
                                    </span>`
                                    }
                                    if(myContacts[i].emerge){
                                    cartona+=
                                    `<span id="emerdis-${i}"
                                    class="heart position-absolute translate-middle fit-size bg-danger text-white rounded-circle d-flex align-items-center justify-content-center border border-2 border-white">
                                    <i class="fa-solid fa-heart-pulse size"></i>
                                    </span>`}
                                    else{
                                        cartona+=`<span id="emerdis-${i}"
                                    class="d-none heart position-absolute translate-middle fit-size bg-danger text-white rounded-circle d-flex align-items-center justify-content-center border border-2 border-white">
                                    <i class="fa-solid fa-heart-pulse size"></i>
                                    </span>`
                                    }
                                    cartona+=
                                `</div>
                                <div class="name-and-number">
                                    <h5 class="fw-bold fs-6 mb-1 text-dark">${myContacts[i].Name}</h5>
                                    <div class="d-flex align-items-center gap-2 text-secondary">
                                        <span
                                            class="phone-icon-box d-flex align-items-center justify-content-center rounded-3">
                                            <i class="fa-solid fa-phone text-primary fs-size"></i>
                                        </span>
                                        <span class="text-muted">${myContacts[i].Phone}</span>
                                    </div>
                                </div>
                            </div>`
                            if(myContacts[i].Mail!=""){
                            cartona+= `<div class="d-flex align-items-center gap-2 text-secondary py-1">
                                <span
                                    class="phone-icon-box d-flex align-items-center justify-content-center rounded-3">
                                    <i
                                        class="fa-solid fa-envelope text-primary mail-color fs-size"></i>
                                </span>
                                <span class="text-muted icons-size">${myContacts[i].Mail}</span>
                            </div>`}
                            if(myContacts[i].Address!=""){
                            cartona+=
                            `<div class="d-flex align-items-center gap-2 text-secondary py-1">
                                <span
                                    class="phone-icon-box d-flex align-items-center justify-content-center rounded-3">
                                    <i
                                        class="fa-solid fa-location-dot text-primary location-color fs-size"></i>
                                </span>
                                <span class="text-muted icons-size">${myContacts[i].Address}</span>
                            </div>`}
                            if(myContacts[i].Group!=""){
                            cartona+=
                            `<div class="d-flex align-items-center gap-2 text-secondary pt-1">
                                <span
                                    class="px-4 ps-4 icons-size phone-icon-box d-flex align-items-center text-primary justify-content-center rounded-3">
                                    ${myContacts[i].Group}
                                </span>
                            </div>`}
                            if(myContacts[i].emerge){
                            cartona+=
                            `<div class="mt-3">
                            <span id="emeriocn-${i}"
                            class="badge bg-danger-light text-danger px-2 py-1 rounded-2 fw-semibold fs-size2 d-inline-flex align-items-center gap-1">
                            <i class="fa-solid fa-heart-pulse"></i> Emergency
                            </span>
                            </div>`}
                            else{
                                cartona+=
                            `<div class="mt-3">
                            <span id="emeriocn-${i}"
                            class="d-none badge bg-danger-light text-danger px-2 py-1 rounded-2 fw-semibold fs-size2 d-inline-flex align-items-center gap-1">
                            <i class="fa-solid fa-heart-pulse"></i> Emergency
                            </span>
                            </div>`
                            }
                            cartona+=
                        `</div>
                        <div
                            class="card-footer p-2 px-3 rounded-bottom-4 d-flex align-items-center justify-content-between">
                            <div class="d-flex column-gap-2">
                                <button
                                    class="phone-style pe-0 me-0 border-0 rounded-3 d-flex align-items-center justify-content-center p-0">
                                    <a href="tel:${myContacts[i].Phone}"><i
                                            class="fa-solid fa-phone text-success"></i></a>
                                </button>`
                            if(myContacts[i].Mail!=""){
                            cartona+=
                                `<button
                                    class="phone-style mail-hover border-0 rounded-3 d-flex align-items-center justify-content-center p-0">
                                    <a href="mailto:aliomara217@gmail.com"><i
                                            class="fa-solid fa-envelope text-success mail-color"></i></a>
                                </button>`}
                            cartona+=
                            `</div>
                            <div class="d-flex align-items-center gap-2">`
                            if(myContacts[i].favo){
                                cartona+= `<!-- 1 -->
                                <button onclick="statusChange(${i})" id="selected-${i}"
                                    class="hover-star px-2 py-1 bg-star text-warning border-0 rounded-3">
                                    <i class="fa-solid fa-star"></i>
                                </button>
                                <!-- 2 -->
                                <button onclick="statusChange(${i})" id="notselected-${i}" 
                                    class="d-none reg-hov reg-star border-0 bg-transparent text-muted px-2 py-1">
                                    <i class="fa-regular fa-star"></i>
                                </button>`
                                }else{
                                cartona+= `<!-- 1 -->
                                <button onclick="statusChange(${i})" id="selected-${i}"
                                    class="d-none hover-star px-2 py-1 bg-star text-warning border-0 rounded-3">
                                    <i class="fa-solid fa-star"></i>
                                </button>
                                <!-- 2 -->
                                <button onclick="statusChange(${i})" id="notselected-${i}" 
                                    class="reg-hov reg-star border-0 bg-transparent text-muted px-2 py-1">
                                    <i class="fa-regular fa-star"></i>
                                </button>`}
                           if(myContacts[i].emerge){
                                    cartona+= `<!-- 1 -->
                                    <button onclick="statusChange2(${i})" id="selected2-${i}"
                                        class="hover-heart px-2 py-1 bg-star bg-danger-light text-danger border-0 rounded-3">
                                        <i class="fa-solid fa-heart-pulse"></i>
                                    </button>
                                    <button onclick="statusChange2(${i})" id="notselected2-${i}"
                                        class="d-none reg-hov reg-heart border-0 bg-transparent text-muted px-2 py-1">
                                        <i class="fa-regular fa-heart"></i>
                                    </button>`
                                    }else{
                                    cartona+= `<!-- 1 -->
                                    <button onclick="statusChange2(${i})" id="selected2-${i}"
                                        class="d-none hover-heart px-2 py-1 bg-star bg-danger-light text-danger border-0 rounded-3">
                                        <i class="fa-solid fa-heart-pulse"></i>
                                    </button>
                                    <button onclick="statusChange2(${i})" id="notselected2-${i}"
                                        class="reg-hov reg-heart border-0 bg-transparent text-muted px-2 py-1">
                                        <i class="fa-regular fa-heart"></i>
                                    </button>`}
                                cartona+=
                                `<button type="button" onclick="setFormUpdate(${i})" data-bs-toggle="modal" data-bs-target="#staticBackdrop"
                                    class="hover-pen on-hover text-secondary border-0 py-1 px-2">
                                    <i class="fa-solid fa-pen"></i>
                                </button>
                                <button onclick="deleteContact(${i})" type="button"
                                    class="hover-trash on-hover text-secondary border-0 py-1 px-2">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>`
    }
    document.getElementById('dis').innerHTML = cartona
    document.getElementById('leftFav').innerHTML = cartona2
    document.getElementById('leftEmer').innerHTML = cartona3
    document.getElementById('total').innerHTML = total
    document.getElementById('yourContacts').innerHTML = total
    document.getElementById('favnumber').innerHTML = favnumber
    document.getElementById('emergnumber').innerHTML = emergnumber
    }
}

function clearInputs(){
    inputName.value = null;
    inputPhone.value = null;
    inputMail.value = null;
    inputAddress.value = null;
    inputGroup.value = '';
    inputCheck1.checked = false;
    inputCheck2.checked = false;
}
function statusChange(index) {
    myContacts[index].favo = !myContacts[index].favo;
    var btn = document.getElementById('selected-' + index);
    var btn2 = document.getElementById('notselected-' + index);
    var btn3 = document.getElementById('stardis-' + index);
    btn.classList.toggle('d-none');
    btn2.classList.toggle('d-none');
    btn3.classList.toggle('d-none');
    localStorage.setItem('contacts', JSON.stringify(myContacts)); //2
    display();
}
function statusChange2(index) {
    myContacts[index].emerge = !myContacts[index].emerge;
    var btn = document.getElementById('selected2-' + index);
    var btn2 = document.getElementById('notselected2-' + index);
    var btn3 = document.getElementById('emerdis-' + index);
    var btn4 = document.getElementById('emeriocn-' + index);
    btn.classList.toggle('d-none');
    btn2.classList.toggle('d-none');
    btn3.classList.toggle('d-none');
    btn4.classList.toggle('d-none');
    localStorage.setItem('contacts', JSON.stringify(myContacts));
    display();
}
function deleteContact(index){
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
        }).then((result) => {
        if (result.isConfirmed){
            myContacts.splice(index, 1)
            localStorage.setItem('contacts', JSON.stringify(myContacts));
            display();
            Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success"
        });
    }else{
        // Swal.fire({
        //     title: "Not Deleted!",
        //     icon: "success"
        // });
    }
});   
}
function SearchContact(){
    var term = searchContact.value;
    var cartona = ''
    for(var i=0; i< myContacts.length; i++){
        if(myContacts[i].Name.toLowerCase().includes(term.toLowerCase())
           || myContacts[i].Phone.toLowerCase().includes(term.toLowerCase())
           || myContacts[i].Mail.toLowerCase().includes(term.toLowerCase()))
        {
            cartona+=
                `<div class="col-md-6">
                    <!-- card -->
                    <div class="contact-card border-0 shadow-sm mx-auto">
                        <div class="card-body p-4 pb-3">
                            <div class="d-flex align-items-start gap-3">
                                <div class="position-relative">
                                    <div
                                        class="avatar d-flex align-items-center justify-content-center rounded-3 text-white fw-medium fs-5">
                                        ${(myContacts[i].Name[0]).toUpperCase()}
                                    </div>`
                                    if(myContacts[i].favo){
                                    cartona+=
                                    `<span id="stardis-${i}"
                                        class="star position-absolute translate-middle fit-size bg-warning text-white rounded-circle d-flex align-items-center justify-content-center border border-2 border-white">
                                        <i class="fa-solid fa-star size"></i>
                                    </span>`}
                                    else{
                                    cartona+=
                                    `<span id="stardis-${i}"
                                        class="d-none star position-absolute translate-middle fit-size bg-warning text-white rounded-circle d-flex align-items-center justify-content-center border border-2 border-white">
                                        <i class="fa-solid fa-star size"></i>
                                    </span>`
                                    }
                                    if(myContacts[i].emerge){
                                    cartona+=
                                    `<span id="emerdis-${i}"
                                    class="heart position-absolute translate-middle fit-size bg-danger text-white rounded-circle d-flex align-items-center justify-content-center border border-2 border-white">
                                    <i class="fa-solid fa-heart-pulse size"></i>
                                    </span>`}
                                    else{
                                        cartona+=`<span id="emerdis-${i}"
                                    class="d-none heart position-absolute translate-middle fit-size bg-danger text-white rounded-circle d-flex align-items-center justify-content-center border border-2 border-white">
                                    <i class="fa-solid fa-heart-pulse size"></i>
                                    </span>`
                                    }
                                    cartona+=
                                `</div>
                                <div class="name-and-number">
                                    <h5 class="fw-bold fs-6 mb-1 text-dark">${myContacts[i].Name}</h5>
                                    <div class="d-flex align-items-center gap-2 text-secondary">
                                        <span
                                            class="phone-icon-box d-flex align-items-center justify-content-center rounded-3">
                                            <i class="fa-solid fa-phone text-primary fs-size"></i>
                                        </span>
                                        <span class="text-muted">${myContacts[i].Phone}</span>
                                    </div>
                                </div>
                            </div>`
                            if(myContacts[i].Mail!=""){
                            cartona+= `<div class="d-flex align-items-center gap-2 text-secondary py-1">
                                <span
                                    class="phone-icon-box d-flex align-items-center justify-content-center rounded-3">
                                    <i
                                        class="fa-solid fa-envelope text-primary mail-color fs-size"></i>
                                </span>
                                <span class="text-muted icons-size">${myContacts[i].Mail}</span>
                            </div>`}
                            if(myContacts[i].Address!=""){
                            cartona+=
                            `<div class="d-flex align-items-center gap-2 text-secondary py-1">
                                <span
                                    class="phone-icon-box d-flex align-items-center justify-content-center rounded-3">
                                    <i
                                        class="fa-solid fa-location-dot text-primary location-color fs-size"></i>
                                </span>
                                <span class="text-muted icons-size">${myContacts[i].Address}</span>
                            </div>`}
                            if(myContacts[i].Group!=""){
                            cartona+=
                            `<div class="d-flex align-items-center gap-2 text-secondary pt-1">
                                <span
                                    class="px-4 ps-4 icons-size phone-icon-box d-flex align-items-center text-primary justify-content-center rounded-3">
                                    ${myContacts[i].Group}
                                </span>
                            </div>`}
                            if(myContacts[i].emerge){
                            cartona+=
                            `<div class="mt-3">
                            <span id="emeriocn-${i}"
                            class="badge bg-danger-light text-danger px-2 py-1 rounded-2 fw-semibold fs-size2 d-inline-flex align-items-center gap-1">
                            <i class="fa-solid fa-heart-pulse"></i> Emergency
                            </span>
                            </div>`}
                            else{
                                cartona+=
                            `<div class="mt-3">
                            <span id="emeriocn-${i}"
                            class="d-none badge bg-danger-light text-danger px-2 py-1 rounded-2 fw-semibold fs-size2 d-inline-flex align-items-center gap-1">
                            <i class="fa-solid fa-heart-pulse"></i> Emergency
                            </span>
                            </div>`
                            }
                            cartona+=
                        `</div>
                        <div
                            class="card-footer p-2 px-3 rounded-bottom-4 d-flex align-items-center justify-content-between">
                            <div class="d-flex column-gap-2">
                                <button
                                    class="phone-style pe-0 me-0 border-0 rounded-3 d-flex align-items-center justify-content-center p-0">
                                    <a href="tel:${myContacts[i].Phone}"><i
                                            class="fa-solid fa-phone text-success"></i></a>
                                </button>`
                            if(myContacts[i].Mail!=""){
                            cartona+=
                                `<button
                                    class="phone-style mail-hover border-0 rounded-3 d-flex align-items-center justify-content-center p-0">
                                    <a href="mailto:aliomara217@gmail.com"><i
                                            class="fa-solid fa-envelope text-success mail-color"></i></a>
                                </button>`}
                            cartona+=
                            `</div>
                            <div class="d-flex align-items-center gap-2">`
                            if(myContacts[i].favo){
                                cartona+= `<!-- 1 -->
                                <button onclick="statusChange(${i})" id="selected-${i}"
                                    class="hover-star px-2 py-1 bg-star text-warning border-0 rounded-3">
                                    <i class="fa-solid fa-star"></i>
                                </button>
                                <!-- 2 -->
                                <button onclick="statusChange(${i})" id="notselected-${i}" 
                                    class="d-none reg-hov reg-star border-0 bg-transparent text-muted px-2 py-1">
                                    <i class="fa-regular fa-star"></i>
                                </button>`
                                }else{
                                cartona+= `<!-- 1 -->
                                <button onclick="statusChange(${i})" id="selected-${i}"
                                    class="d-none hover-star px-2 py-1 bg-star text-warning border-0 rounded-3">
                                    <i class="fa-solid fa-star"></i>
                                </button>
                                <!-- 2 -->
                                <button onclick="statusChange(${i})" id="notselected-${i}" 
                                    class="reg-hov reg-star border-0 bg-transparent text-muted px-2 py-1">
                                    <i class="fa-regular fa-star"></i>
                                </button>`}
                           if(myContacts[i].emerge){
                                    cartona+= `<!-- 1 -->
                                    <button onclick="statusChange2(${i})" id="selected2-${i}"
                                        class="hover-heart px-2 py-1 bg-star bg-danger-light text-danger border-0 rounded-3">
                                        <i class="fa-solid fa-heart-pulse"></i>
                                    </button>
                                    <button onclick="statusChange2(${i})" id="notselected2-${i}"
                                        class="d-none reg-hov reg-heart border-0 bg-transparent text-muted px-2 py-1">
                                        <i class="fa-regular fa-heart"></i>
                                    </button>`
                                    }else{
                                    cartona+= `<!-- 1 -->
                                    <button onclick="statusChange2(${i})" id="selected2-${i}"
                                        class="d-none hover-heart px-2 py-1 bg-star bg-danger-light text-danger border-0 rounded-3">
                                        <i class="fa-solid fa-heart-pulse"></i>
                                    </button>
                                    <button onclick="statusChange2(${i})" id="notselected2-${i}"
                                        class="reg-hov reg-heart border-0 bg-transparent text-muted px-2 py-1">
                                        <i class="fa-regular fa-heart"></i>
                                    </button>`}
                                cartona+=
                                `<button type="button" onclick="setFormUpdate(${i})" data-bs-toggle="modal" data-bs-target="#staticBackdrop"
                                    class="hover-pen on-hover text-secondary border-0 py-1 px-2">
                                    <i class="fa-solid fa-pen"></i>
                                </button>
                                <button onclick="deleteContact(${i})" type="button"
                                    class="hover-trash on-hover text-secondary border-0 py-1 px-2">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>`
            }
        }
        document.getElementById('dis').innerHTML = cartona  
}

var golindex;
function setFormUpdate(index){
    golindex = index;
    inputName.value = myContacts[index].Name
    inputPhone.value = myContacts[index].Phone
    inputMail.value = myContacts[index].Mail
    inputAddress.value = myContacts[index].Address
    inputGroup.value = myContacts[index].Group
    inputCheck1.checked = myContacts[index].favo
    inputCheck2.checked = myContacts[index].emerge
    mainBtn.classList.add('d-none');
    secondBtn.classList.remove('d-none');
}

function updateProduct(){
    var contact = {
        Name: inputName.value,
        Phone: inputPhone.value,
        Mail: inputMail.value,
        Address: inputAddress.value,
        Group: inputGroup.value,
        favo: inputCheck1.checked, 
        emerge: inputCheck2.checked
    }
    for(var i=0; i<myContacts.length; i++){
        if(inputPhone.value==myContacts[i].Phone && i != golindex)
        {
            Swal.fire({
                icon: "error",
                title: "Duplicate Phone Number",
                text: `This Number is Already Exist for: ${myContacts[i].Name}`
            });
            // alert('This Number is Already Exist for: '+ myContacts[i].Name)
            return
        }
    }
    myContacts.splice(golindex,1, contact);
    localStorage.setItem('contacts', JSON.stringify(myContacts));
    display();

    mainBtn.classList.remove('d-none');
    secondBtn.classList.add('d-none');
    clearInputs()
}

function validateAll(x){
    var value = x.value;
    var id = x.id;
    var regex = {
        name: /^[A-Za-z\s]{2,50}$/,
        phone: /^(010|011|012|015)[0-9]{8}$/,
        email: /^[A-Za-z_.0-9]+@gmail\.com$/
    }
    if(regex[id].test(value)){
        x.classList.add('is-valid');
        x.classList.remove('is-invalid');
        x.nextElementSibling.classList.replace('d-block', 'd-none')
        return true
    }
    else{
        x.classList.add('is-invalid');
        x.classList.remove('is-valid');
        x.nextElementSibling.classList.replace('d-none','d-block')
        return false
    }
}
