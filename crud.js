let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let category = document.getElementById("category");
let count = document.getElementById("count");
let createBtn = document.getElementById("create");
let allData = document.getElementById("allData");


function calcTotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = 'green';
    } else {
        total.innerHTML = '';
        total.style.background = "red";
    }
}


let productdata;

if (localStorage.getItem("products") != null) {
    productdata = JSON.parse(localStorage.getItem("products"));
} else {
    productdata = [];
}

createBtn.onclick = function () {
    creteProduct();
    // console.log(productdata);
    clearData();
    readData();
}
function clearData() {
    title.value = '';
    count.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    category.value = '';
    total.innerHTML = '';
    total.style.background = "red";
}

function creteProduct() {
    let newProduct = {
        title: title.value,
        count: count.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        catgory: category.value

    };
    for (let i = 0; i < count.value; i++) {
        productdata.push(newProduct);
    }
    localStorage.setItem("products", JSON.stringify(productdata));


}

function readData() {
    let tabel = '';



    for (let i = 0; i < productdata.length; ++i) {
        // tabel = productdata[i];
        // console.log(tabel);
        tabel += `
        <tr>
                  <td>${i + 1}</td>
                 <td>${productdata[i].title}</td>
                 <td>${productdata[i].price}</td>
                 <td>${productdata[i].taxes}</td>
                 <td>${productdata[i].ads}</td>
                 <td>${productdata[i].discount}</td>
                 <td>${productdata[i].total}</td>
                 <td>${productdata[i].catgory}</td>
                 <td><button id="update" onclick = "updateProduct(${i})">update</button></td>
                 <td><button id="delete" onclick = "deleteProduct(${i})">delete</button></td>
                 </tr>
                        `;
    }
    allData.innerHTML = tabel;


}


function deleteProduct(index) {
    productdata.splice(index, 1);
    localStorage.products = JSON.stringify(productdata);
    readData();
}

let mood = 'create'; // لتحديد الوضع الحالي (create أو update)
let tmp; // يخزن رقم المنتج الجاري تعديله

function updateProduct(index) {
    // جلب بيانات المنتج المحدد
    let product = productdata[index];

    // عرض البيانات في الخانات
    title.value = product.title;
    price.value = product.price;
    taxes.value = product.taxes;
    ads.value = product.ads;
    discount.value = product.discount;
    calcTotal();
    count.style.display = 'none'; // نخفي count أثناء التعديل
    category.value = product.catgory;

    // نغير زر الإنشاء إلى تحديث
    createBtn.innerHTML = 'Update';
    mood = 'update';
    tmp = index;

    // نطلع لأعلى الصفحة
    scroll({
        top: 0,
        behavior: 'smooth'
    });
}

// نعدل زر create ليتصرف حسب الحالة
function creteProduct() {
    let newProduct = {
        title: title.value,
        count: count.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        catgory: category.value
    };

    if (mood === 'create') {
        for (let i = 0; i < count.value; i++) {
            productdata.push(newProduct);
        }
    } else {
        // تعديل العنصر القديم
        productdata[tmp] = newProduct;
        mood = 'create';
        createBtn.innerHTML = 'Create';
        count.style.display = 'block';
    }

    localStorage.setItem("products", JSON.stringify(productdata));
}
let searchMood = 'title'; // الوضع الافتراضي للبحث

function getSearchMood(id) {
  // نحدد نوع البحث (بالعنوان أو الفئة)
  searchMood = id;
  let search = document.getElementById('search');

  if (searchMood === 'title') {
    search.placeholder = 'Search By Title';
  } else {
    search.placeholder = 'Search By Category';
  }

  // نرجّع الفوكس لحقل البحث
  search.focus();
  search.value = '';
  readData();
}

function searchData(value) {
  let table = '';
  value = value.toLowerCase(); // لتسهيل المقارنة

  for (let i = 0; i < productdata.length; i++) {
    if (searchMood === 'title') {
      if (productdata[i].title.toLowerCase().includes(value)) {
        table += `
        <tr>
          <td>${i + 1}</td>
          <td>${productdata[i].title}</td>
          <td>${productdata[i].price}</td>
          <td>${productdata[i].taxes}</td>
          <td>${productdata[i].ads}</td>
          <td>${productdata[i].discount}</td>
          <td>${productdata[i].total}</td>
          <td>${productdata[i].catgory}</td>
          <td><button onclick="updateProduct(${i})">update</button></td>
          <td><button onclick="deleteProduct(${i})">delete</button></td>
        </tr>`;
      }
    } else {
      if (productdata[i].catgory.toLowerCase().includes(value)) {
        table += `
        <tr>
          <td>${i + 1}</td>
          <td>${productdata[i].title}</td>
          <td>${productdata[i].price}</td>
          <td>${productdata[i].taxes}</td>
          <td>${productdata[i].ads}</td>
          <td>${productdata[i].discount}</td>
          <td>${productdata[i].total}</td>
          <td>${productdata[i].catgory}</td>
          <td><button onclick="updateProduct(${i})">update</button></td>
          <td><button onclick="deleteProduct(${i})">delete</button></td>
        </tr>`;
      }
    }
  }
  allData.innerHTML = table;
}
