let category_nav_list = document.querySelector(".category_nav_list");

function Open_Categ_list(){
    category_nav_list.classList.toggle("active")

}

let nav_links = document.querySelector(".nav_links")

function open_Menu() {
    nav_links.classList.toggle("active")
}
function setActiveNavLink() {
    // Get the current page URL path (e.g., "/about.html")
    const currentPage = window.location.pathname;

    // Extract just the filename from the path
    const currentFile = currentPage.split('/').pop();

    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav_links li a');

    // Loop through each nav link
    navLinks.forEach(link => {
        // Get the href attribute and extract just the filename
        const linkHref = link.getAttribute('href');
        const linkFile = linkHref.split('/').pop();

        // Only add active class if the filenames match exactly
        if (currentFile === linkFile) {
            // Add active class to the parent li element
            link.parentElement.classList.add('active');
        } else {
            // Remove active class if it exists (in case of navigation without page reload)
            link.parentElement.classList.remove('active');
        }
    });
}

// Call the function when the page loads
document.addEventListener('DOMContentLoaded', setActiveNavLink);

var cart = document.querySelector('.cart');

function open_close_cart() {
    cart.classList.toggle("active")
}

fetch('products.json')
.then(response => response.json())
.then(data => {
    
    const addToCartButtons = document.querySelectorAll(".btn_add_cart")

    addToCartButtons.forEach(button =>{
        button.addEventListener("click", (event) => {
            const productId = event.target.getAttribute('data-id')
            const selcetedProduct = data.find(product => product.id == productId)
            

            addToCart(selcetedProduct)

            const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`)

            allMatchingButtons.forEach(btn =>{
                btn.classList.add("active")
                btn.innerHTML = `      <i class="fa-solid fa-cart-shopping"></i> Item in cart`
            })
        })
    })
    
    
})


function addToCart(product) {

    let cart = JSON.parse(localStorage.getItem('cart')) || []

    cart.push({... product , quantity: 1})
    localStorage.setItem('cart' , JSON.stringify(cart))


    updateCart()
}



function updateCart() {
    const cartItemsContainer = document.getElementById("cart_items")

    const cart = JSON.parse(localStorage.getItem('cart')) || []

    const checkout_items  = document.getElementById ("checkout_items")

    if(checkout_items){
        checkout_items.innerHTML = "" ;
    }

    var total_Price = 0
    var total_count = 0

    cartItemsContainer.innerHTML = "" ;
    cart.forEach((item , index) => {

        let total_Price_item = item.price * item.quantity;

        total_Price += total_Price_item
        total_count += item.quantity
        // `images/Image ${index + 1}.jpg`
    
        cartItemsContainer.innerHTML += `

            <div class="item_cart">
                <img src="${item.img}" alt="">
                <div class="content">
                    <h4>${item.name}${item.size ? ` - ${item.size}` : ''}</h4>
                    <p class="price_cart">EGP ${total_Price_item}</p>
                    <div class="quantity_control">
                        <button class="decrease_quantity" data-index=${index}>-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="Increase_quantity" data-index=${index}>+</button>
                    </div>
                </div>

                <button class="delete_item" data-inex="${index}" ><i class="fa-solid fa-trash-can"></i></button>
               
            </div>


        `
        if(checkout_items){
            checkout_items.innerHTML +=`
             <div class="item_cart">

                            <div class="image_name">
                                <img src="${item.img}" alt="">

                                <div class="content">
                                    <h4>${item.name}${item.size ? ` - ${item.size}` : ''}</h4>
                                    <p class="price_cart">EGP ${total_Price_item}</p>
                                    <div class="quantity_control">
                                        <button class="decrease_quantity" data-index=${index}>-</button>
                                        <span class="quantity">${item.quantity}</span>
                                        <button class="Increase_quantity" data-index=${index}>+</button>
                                    </div>
                                </div>
                            </div>


                            <button class="delete_item" data-inex="${index}"><i class="fa-solid fa-trash-can"></i></button>



                        </div>
            
            
            
            
            
            
            `


        }


    })


    const price_cart_total = document.querySelector('.price_cart_toral')
    
    const count_item_cart = document.querySelector('.Count_item_cart')

    const count_item_header = document.querySelector('.count_item_header')
    
    price_cart_total.innerHTML = `EGP ${total_Price}`

    count_item_cart.innerHTML = total_count

    count_item_header.innerHTML = total_count

    if(checkout_items){
        const subtotal_checkout = document.querySelector('.subtotal_checkout')
        const total_checkout = document.querySelector('.total_checkout')


        subtotal_checkout.innerHTML = `EGP ${total_Price}`
        total_checkout.innerHTML = `EGP ${total_Price + 50}`
    }


    const increaseButtons = document.querySelectorAll(".Increase_quantity")
    const decreaseButtons = document.querySelectorAll(".decrease_quantity")

    increaseButtons.forEach(button => {
        button.addEventListener("click" , (event) =>{
            const itemIndex = event.target.getAttribute("data-index")
            increaseQuantity(itemIndex)
        })
    })


    decreaseButtons.forEach(button => {
        button.addEventListener("click" , (event) =>{
            const itemIndex = event.target.getAttribute("data-index")
            decreaseQuantity(itemIndex)
        })
    })



    const delteButtons = document.querySelectorAll('.delete_item')
    
    delteButtons.forEach(button =>{
        button.addEventListener('click' , (event) =>{
            const itemIndex = event.target.closest('button').getAttribute('data-inex')
            removeFromCart(itemIndex)
        })
    })

}


function increaseQuantity(index){
    let cart = JSON.parse(localStorage.getItem('cart')) || []
    cart[index].quantity += 1
    localStorage.setItem('cart' , JSON.stringify(cart))
    updateCart()
}

function decreaseQuantity(index){
    let cart = JSON.parse(localStorage.getItem('cart')) || []

    if (cart[index].quantity > 1){
        cart[index].quantity -= 1
    }
 
    localStorage.setItem('cart' , JSON.stringify(cart))
    updateCart()
}





function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const removedProduct = cart.splice(index, 1)[0];
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update cart UI
    updateCart();

    // Update cart buttons state
    updateButoonsState(removedProduct.id);

    // Update wishlist buttons as well
    updateWishlistCartButtons(removedProduct.id, false);
}
function updateWishlistCartButtons(productId, isInCart) {
    const wishlistCartButtons = document.querySelectorAll(`.wishlist .add_to_cart[data-id="${productId}"]`);

    wishlistCartButtons.forEach(button => {
        if (isInCart) {
            button.classList.add('in-cart');
            button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Added to Cart`;
        } else {
            button.classList.remove('in-cart');
            button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Add to Cart`;
        }
    });
}

function updateButoonsState(productId) {
    const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`)
    allMatchingButtons.forEach(button =>{
        button.classList.remove('active');
        button.innerHTML = `      <i class="fa-solid fa-cart-shopping"></i> add to cart`
    })
}

updateCart()

// Get the phone input element
const phoneInput = document.getElementById('phone');
const phoneError = document.getElementById('phoneError');

// Add event listener for input changes
phoneInput.addEventListener('input', function(e) {
    // Remove any non-numeric characters
    this.value = this.value.replace(/\D/g, '');

    // Limit to 11 digits
    if (this.value.length > 11) {
        this.value = this.value.slice(0, 11);
    }

    // Check if it's a valid Egyptian mobile number
    validatePhoneNumber();
});

// Function to validate the phone number
function validatePhoneNumber() {
    const phoneNumber = phoneInput.value;
    const validPrefix = /^01[0125]\d{8}$/.test(phoneNumber);

    if (phoneNumber.length > 0 && (!validPrefix || phoneNumber.length !== 11)) {
        phoneError.style.display = 'block';
        return false;
    } else {
        phoneError.style.display = 'none';
        return true;
    }
}

// Form validation function
function validateForm() {
    return validatePhoneNumber();
}

// Toggle contact menu function
function toggleContactMenu(event) {
    event.preventDefault();
    const contactMenu = event.target.closest('.contact-menu');
    const contactList = contactMenu.querySelector('.contact-list');
    
    // Close other open contact menus
    document.querySelectorAll('.contact-list').forEach(list => {
        if (list !== contactList) {
            list.classList.remove('active');
        }
    });
    
    // Toggle current contact menu
    contactList.classList.toggle('active');
}

// WhatsApp checkout function
function checkoutViaWhatsApp() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        alert('سلة المشتريات فارغة! يرجى إضافة بعض المنتجات أولاً.');
        return;
    }
    
    const phone = "201111138646"; // رقم واتساب المطعم
    
    let message = "السلام عليكم ورحمة الله وبركاته 🌹\n";
    message += "أرغب في تأكيد الطلب التالي من *بيتزا الكوثر*:\n\n";
    
    let totalPrice = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        message += `🔹 ${index + 1}. ${item.name}`;
        if (item.size) {
            message += ` — الحجم: ${item.size}`;
        }
        message += `\n   ▪ الكمية: ${item.quantity}\n   ▪ السعر: ${itemTotal} ج.م\n\n`;
    });
    
    message += `💰 *الإجمالي:* ${totalPrice} ج.م\n\n`;
    
    // 📝 بيانات العميل (فارغة ليملأها بنفسه)
    message += "👤 *الاسم:* ..........................\n";
    message += "📞 *رقم الهاتف:* ..........................\n";
    message += "📍 *العنوان (العميل):* ..........................\n\n";
    
    message += "شكراً لاختياركم *بيتزا الكوثر* 🍕🌹";
    
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    open_close_cart();
}

