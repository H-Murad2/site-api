const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');
let detailContainer = document.getElementById("detailContainer"); // HTML-də bu ID-li bir div olmalıdır

function getSingleProduct(id) {
    if (!id) return;
    fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(product => {
            renderDetail(product);
        })
        .catch(err => console.error("Məhsul yüklənərkən xəta:", err));
}

function renderDetail(product) {
    if (!detailContainer) return;
    detailContainer.innerHTML = `
        <div class="grid items-start grid-cols-1 lg:grid-cols-5 gap-12 p-6">
            <div class="lg:col-span-3 bg-gray-100 rounded-xl p-8 flex justify-center">
                <img src="${product.image}" alt="${product.title}" class="max-w-xs object-contain" />
            </div>
            <div class="lg:col-span-2">
                <h2 class="text-2xl font-bold text-gray-800">${product.title}</h2>
                <p class="text-sm text-blue-500 mt-2 uppercase font-bold">${product.category}</p>
                <p class="text-gray-600 mt-6 leading-relaxed">${product.description}</p>
                <div class="mt-8">
                    <span class="text-3xl font-semibold text-gray-900">$${product.price}</span>
                </div>
                <button class="mt-10 w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition">
                    Add to Cart
                </button>
                <a href="index.html" class="block text-center mt-4 text-gray-500 underline text-sm">Geri qayıt</a>
            </div>
        </div>`;
}

getSingleProduct(productId);