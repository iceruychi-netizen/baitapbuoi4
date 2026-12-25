var women = [
    {
        id: 1,
        name: "Set áo đen chân váy trắng - VN0001",
        price: "269.000 vnđ",
        oldPrice: "370.000 vnđ",
        image: "images/nu-1.jpg"
    },
    {
        id: 2,
        name: "Đầm yếm phối sơ mi - VN0002",
        price: "249.000 vnđ",
        oldPrice: "369.000 vnđ",
        image: "images/nu-2.jpg"
    },
    {
        id: 3,
        name: "Áo trễ vai phối chân váy - US0002",
        price: "159.000 vnđ",
        oldPrice: "390.000 vnđ",
        image: "images/nu-3.jpg"
    },
    {
        id: 4,
        name: "Đầm trắng dự tiệc - VN0004",
        price: "299.000 vnđ",
        oldPrice: "420.000 vnđ",
        image: "images/nu-4.jpg"
    }
];

var man = [
    {
        id: 1,
        name: "Áo khoác tweed xanh than",
        code: "TC1025011BA",
        price: "300.000",
        image: "images/nam-1.jpg"
    },
    {
        id: 2,
        name: "Áo sơ mi ngắn tay đen phối thun",
        code: "TC1025011BA",
        price: "250.000",
        image: "images/nam-2.jpg"
    },
    {
        id: 3,
        name: "Áo cardigan xám phối sơ mi",
        code: "TC1025011BA",
        price: "398.000",
        image: "images/nam-3.jpg"
    },
    {
        id: 4,
        name: "Áo khoác kem túi hộp nam",
        code: "TC1025011BA",
        price: "300.000",
        image: "images/nam-4.jpg"
    }
];

function listProducts() {
    var womenEl = document.getElementById("women");
    var menEl = document.getElementById("men");

    if (womenEl) {
        womenEl.innerHTML = "";
        for (let i = 0; i < women.length; i++) {
            var htmlWomen = '<div class="col-lg-3 col-md-6 mb-4">';
            htmlWomen += '  <div class="product-card-women">';
            htmlWomen += '    <img src="' + women[i].image + '" alt="' + women[i].name + '">';
            htmlWomen += '    <div class="product-info">';
            htmlWomen += '      <div class="product-name">' + women[i].name + '</div>';
            htmlWomen += '      <div class="price-row">';
            htmlWomen += '        <span class="price-new">' + women[i].price + '</span>';
            htmlWomen += '        <span class="price-old">' + women[i].oldPrice + '</span>';
            htmlWomen += '      </div>';
            htmlWomen += '      <button class="btn-order-red" onclick="oder()">Đặt Mua</button>';
            htmlWomen += '    </div>';
            htmlWomen += '  </div>';
            htmlWomen += '</div>';
            womenEl.innerHTML += htmlWomen;
        }
    }

    if (menEl) {
        menEl.innerHTML = "";
        for (let i = 0; i < man.length; i++) {
            var htmlMen = '<div class="col-lg-3 col-md-6 mb-4">';
            htmlMen += '  <div class="card card-men">';
            htmlMen += '    <img src="' + man[i].image + '" class="card-img-top" alt="' + man[i].name + '">';
            htmlMen += '    <div class="card-body">';
            htmlMen += '      <h5 class="card-title">' + man[i].name + '</h5>';
            htmlMen += '      <p class="card-text">' + man[i].price + '</p>';
            htmlMen += '      <a href="#" class="btn btn-primary" onclick="oder(); return false;">Đặt mua</a>';
            htmlMen += '    </div>';
            htmlMen += '  </div>';
            htmlMen += '</div>';
            menEl.innerHTML += htmlMen;
        }
    }
}

function oder() {
    alert("thank you your order ");
}
