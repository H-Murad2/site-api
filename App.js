let productList = document.getElementById("productList");
let cartList = document.getElementById("cartList");
let cartCount = document.getElementById("cartCount");
let favCount = document.getElementById("favCount");
let favList = document.getElementById("favList");
let priceList = document.getElementById("priceList");
let sebet = [];
let favs = [];
let allProducts = [];


function getProducts() {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {
            allProducts = data; 
            renderProducts();
        })
        .catch(err => console.error("Xəta baş verdi:", err));
}


function renderProducts() {
    if (!productList) return;
    productList.innerHTML = allProducts.map(product => `
        <div id="${product.id}" class="flex flex-col border border-gray-300 shadow-sm rounded-md p-1.5 transition-all relative overflow-hidden">
            <a onclick="showDetails(${product.id})" href="javascript:void(0)" class="block">
              <div class="w-full bg-slate-50 rounded-md overflow-hidden">
                <img src="${product.image}" alt="${product.title}" class="w-full aspect-square object-contain p-2" />
              </div>
              <div class="py-4 px-2 text-left">
                <h6 class="text-sm font-semibold text-slate-900 line-clamp-2">${product.title}</h6>
                <div class="mt-2">
                  <p class="text-slate-900 font-medium text-sm">
                    <span class="mr-1.5">MRP:</span>$${product.price}
                  </p>
                </div>
              </div>
            </a>
            <div class="mt-3 h-10">
              <div class="flex items-center absolute bottom-0 left-0 right-0 w-full h-10">
                <button onclick="addFavs(${product.id})" type="button" class="flex items-center justify-center cursor-pointer border-t border-gray-200 outline-0 h-full w-1/4 hover:bg-gray-100">
                  <svg xmlns="http://www.w3.org/2000/svg" class="fill-theme-color w-5 h-5" viewBox="0 0 66 66">
                    <path d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4Z"></path>
                  </svg>
                </button>
                <button onclick="addBasket(${product.id})" type="button" class="flex items-center justify-center bg-[#fc2779] hover:bg-[#ff0968] cursor-pointer text-sm text-white font-semibold border-0 outline-0 h-full w-9/12">
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
    `).join("");
}

function showDetails(productId) {
    window.location.href = `detail.html?id=${productId}`;
}

function showSebet() {
    cartList.innerHTML = "";
    let totalPrice = 0;
    cartList.innerHTML = sebet.map((item, index) => {
        totalPrice += item.price * item.count;
        return `
            <div class="grid md:grid-cols-4 items-center md:gap-4 gap-6 py-4">
                <div class="col-span-2 flex items-center gap-6">
                    <div class="w-20 h-20 shrink-0">
                        <img src="${item.image}" class="w-full h-full object-contain" />
                    </div>
                    <div>
                        <h3 class="text-[15px] font-semibold text-slate-900">${item.title}</h3>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <button onclick="updateCount(${index},'minus')" class="w-5 h-5 bg-gray-200">-</button>
                    <span class="font-semibold text-[15px]">${item.count}</span>
                    <button onclick="updateCount(${index},'plus')" class="w-5 h-5 bg-gray-200">+</button>
                </div>
                <div class="flex items-center">
                    <h4 class="text-[15px] font-semibold text-slate-900">$${(item.price * item.count).toFixed(2)}</h4>
                    <svg onclick="removeItem(${index})" xmlns="http://www.w3.org/2000/svg" class="w-3 cursor-pointer shrink-0 fill-red-500 ml-auto" viewBox="0 0 320.591 320.591">
                        <path d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"></path>
                        <path d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"></path>
                    </svg>
                </div>
            </div>`;
    }).join("");
    priceList.innerHTML = `<li class="flex flex-wrap gap-4 text-sm pt-4 font-semibold text-slate-900">Total <span class="ml-auto">$${totalPrice.toFixed(2)}</span></li>`;
}

function addBasket(id) {
    let product = allProducts.find(p => p.id === id);
    let existingProduct = sebet.find(item => item.id === id);
    if (existingProduct) {
        existingProduct.count += 1;
    } else {
        sebet.push({ ...product, count: 1 }); 
    }
    cartCount.innerHTML = sebet.length;
    showSebet();
}

function removeItem(index) {
    sebet.splice(index, 1);
    if (sebet.length == 0) document.getElementById('modal').style.display = 'none';
    cartCount.innerHTML = sebet.length;
    showSebet();
}

function openSebet() {
    let modal = document.getElementById('modal');
    modal.style.display = (modal.style.display === 'none' || modal.style.display === '') ? 'block' : 'none';
}

function updateCount(index, action) {
    if (action === 'plus') {
        sebet[index].count += 1;
    } else if (action === 'minus') {
        if (sebet[index].count > 1) {
            sebet[index].count -= 1;
        } else {
            sebet.splice(index, 1);
        }
    }
    cartCount.innerHTML = sebet.length;
    showSebet();
}

function showFavs() {
    favList.innerHTML = "";
    favList.innerHTML = favs.map((item, index) => `
        <div class="grid md:grid-cols-4 items-center md:gap-4 gap-6 py-4">
            <div class="col-span-2 flex items-center gap-6">
                <div class="w-20 h-20 shrink-0">
                    <img src="${item.image}" class="w-full h-full object-contain" />
                </div>
                <div>
                    <h3 class="text-[15px] font-semibold text-slate-900">${item.title}</h3>
                </div>
            </div>
            <div class="flex items-center">
                <h4 class="text-[15px] font-semibold text-slate-900">$${item.price}</h4>
                <svg onclick="removeFav(${index})" xmlns="http://www.w3.org/2000/svg" class="w-3 cursor-pointer shrink-0 fill-red-500 ml-auto" viewBox="0 0 320.591 320.591">
                    <path d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"></path>
                    <path d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"></path>
                </svg>
            </div>
        </div>`).join("");
}

function addFavs(id) {
    let product = allProducts.find(p => p.id === id);
    if (product && !favs.find(f => f.id === id)) {
        favs.push(product);
        favCount.innerHTML = favs.length;
        showFavs();
    }
}

function removeFav(index) {
    favs.splice(index, 1);
    if (favs.length == 0) document.getElementById('modal2').style.display = 'none';
    favCount.innerHTML = favs.length;
    showFavs();
}

function openFavs() {
    let modal2 = document.getElementById('modal2');
    modal2.style.display = (modal2.style.display === 'none' || modal2.style.display === '') ? 'block' : 'none';
}

getProducts();