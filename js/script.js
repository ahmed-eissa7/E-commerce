//  open & close cart
const cart = document.querySelector('.cart');

function openCart() {
    cart.classList.add('active');
};
function closeCart() {
    cart.classList.remove('active');
};

//  open & close menu // Responsive
const menu = document.querySelector('#menu');

function openMenu() {
    menu.classList.add('active');
};
function closeMenu() {
    menu.classList.remove('active');
};

// info_item_home -- item page
const Big_img_item = document.getElementById("Big_img_item")

function cahnge_img(img) {
    Big_img_item.src = img;
}

// Add_item_in_cart
var all_products;
let item_in_cart = document.querySelector(".item-in-cart");

let product_cart = [];

let count_item = document.querySelector(".count-item");
let price_cart = document.querySelector(".price-cart");

let count_item_cart = document.querySelector(".count_item_cart");
let price_cart_total = document.querySelector(".price-cart-total");

function add_to_cart(id) {
    const found = product_cart.find(item => item.id === all_products[id].id);

    if (!found) {
        const product = { ...all_products[id], quantity: 1 };
        product_cart.push(product);
    }

    save_localStorage();
    get_item_in_cart();
};

function get_item_in_cart() {
    let total_price = 0;
    let total_quantity = 0;
    let item_c = "";

    product_cart.forEach((product, index) => {
        item_c += `
            <div class="item-cart">
                <img src="${product.img}" alt="">

                <div class="content">
                    <h4> ${product.name} </h4>
                    <div class="plus_minus">
                        <button onclick="minus(${index})"> - </button>
                        <span class="num"> ${product.quantity} </span>
                        <button onclick="plus(${index})"> + </button>
                    </div>
                    <p class="price-cart"> $${product.price * product.quantity} </p>
                </div>
                
                <button onclick="remove_from_cart(${index})" class="dellet-item">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;

        total_price += product.price * product.quantity;
        total_quantity += product.quantity; 
    });

    item_in_cart.innerHTML = item_c;

    count_item.innerHTML = total_quantity;
    price_cart.innerHTML = "$" + total_price;

    count_item_cart.innerHTML = ` ( ${total_quantity} Item in cart ) `;
    price_cart_total.innerHTML = "$" + total_price;
3

    save_localStorage();
};

// remove_item_in_cart
function remove_from_cart(index) {
    const idPro = product_cart[index].id;
    reset_button(idPro);

    product_cart.splice(index, 1);

    product_cart.length === 0 ? closeCart() : openCart();

    save_localStorage();
    get_item_in_cart();
};

function plus(index) {
    if( product_cart[index].quantity < 10 ) {
        product_cart[index].quantity++;
    }
    save_localStorage();
    get_item_in_cart();
};

function minus(index) {
    if (product_cart[index].quantity > 1) {
        product_cart[index].quantity--;
    } else {
        const idPro = product_cart[index].id;
        reset_button(idPro);
        product_cart.splice(index, 1);
    }

    save_localStorage();
    get_item_in_cart();
};

function reset_button(id) {
    document.querySelectorAll(".btn_pro").forEach(bottom => {
        if (parseInt(bottom.getAttribute("data-id")) === id) {
            bottom.classList.remove("active");
        };
    });
    save_localStorage();
};

//  save_localStorage
function save_localStorage() {
    localStorage.setItem("cart", JSON.stringify(product_cart));
};

//  get_localStorage
function get_localStorage() {
    let savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) {
        product_cart = savedCart;
    }
};


function update_button() {
    document.querySelectorAll(".btn_pro").forEach(botton => {
        const id = parseInt(botton.getAttribute("data-id"));

        let foundBotton = product_cart.find(item => item.id === id);

        if(foundBotton) {
            botton.classList.add("active");
        }
        else {
            botton.classList.remove("active");
        }
    });
};


window.addEventListener("DOMContentLoaded" , () => {
    get_localStorage();
    get_item_in_cart();
    update_button()
});

// scroll to top
let to_top = document.querySelector(".to_top");
to_top.addEventListener("click", () => {
    scrollTo({
        top: 0,
        behavior: "smooth",
    });
});



