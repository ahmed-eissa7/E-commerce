
//  open & close menu // Responsive
const menu = document.querySelector('#menu');

function openMenu() {
    menu.classList.add('active');
};
function closeMenu() {
    menu.classList.remove('active');
};

let item_order = document.querySelector(".item_order");

let product_cart = [];

let price_order = document.querySelector(".price_order");

function display_product() {
    let item_c = "";
    let total_price = 0;

    product_cart.forEach((product , index) => {
        item_c += `
            <div class="order_item">   
                    <img src="${product.img}" alt="">

                    <div class="content">
                        <h4> ${product.name}</h4>

                        <div class="plus_minus">
                            <button class="btn_p" onclick="minus_item(${index})"> - </button>
                            <span class="num"> ${product.quantity} </span>
                            <button class="btn_p" onclick="plus_item(${index})"> + </button>
                        </div>
                        <p> $${product.price} </p>
                    </div>

                <button onclick="remove_item(${index})" class="dellet-item">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;

        total_price += product.price * product.quantity;
    });

    price_order.innerHTML = "$" + total_price.toFixed(2);

    item_order.innerHTML = item_c;
    save_local();
};


function remove_item(index) {
    product_cart.splice(index , 1);
    display_product();
    save_local();
};

function plus_item(index) {
    if (product_cart[index].quantity < 10) {
        product_cart[index].quantity ++;
    }

    display_product();
    save_local();
};

function minus_item(index) {
    if( product_cart[index].quantity > 1 ) {
        product_cart[index].quantity --;
    }
    else {
        product_cart.splice(index , 1);
    }

    display_product();
    save_local(); 
};


function save_local() {
    localStorage.setItem("cart" , JSON.stringify(product_cart));
};

function get_local() {
    let savedCart = JSON.parse(localStorage.getItem("cart"));

    if(savedCart) {
        product_cart = savedCart;
    };
};

window.addEventListener("DOMContentLoaded" , () => {
    get_local();
    display_product();
});



