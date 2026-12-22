const product = {
    name: "Mouse Wireless",
    price: 200000,
};

const formatRupiah = (amount) => `Rp ${amount.toLocaleString("id-ID")}`;


const applyPercentDiscount = (price, discount) => {
    if (discount < 0 || discount > 100) {
        return "Invalid discount percentage";
    }
    return formatRupiah(price - (price * discount / 100));
};

// console.log(applyPercentDiscount(product.price, 10)); // Rp 180.000
// console.log(applyPercentDiscount(product.price, 25)); // Rp 150.000
// console.log(applyPercentDiscount(product.price, 0)); // Rp 200.000

// Buat function applyFixedDiscount(price, amount) yang mengembalikan harga setelah dipotong nominal tertentu.


const applyFixedDiscount = (price, promo) => {
    if (promo < price || promo == price) {
        return formatRupiah(price - promo)
    }
    return "discount tidak valid"
}

// console.log(applyFixedDiscount(150000, 20000));  // 130000
// console.log(applyFixedDiscount(150000, 200000)); // 0

// Soal 3: Diskon Persen dengan Batas Maksimal

// Promo: "Diskon 50%, maksimal Rp 30.000".

// Buat function applyCappedDiscount(price, percent, maxDiscount). Potongannya dihitung dari persen, tapi tidak boleh melebihi maxDiscount.

//     js


const applyCappedDiscount = (price, percent, maxDiscount) => {
  const discount = (price * percent) / 100
  const finalDiscount = Math.min(discount, maxDiscount);
  return formatRupiah(price - finalDiscount)
};

console.log(applyCappedDiscount(150000, 50, 20000)); // 120000
console.log(applyCappedDiscount(40000, 50, 30000));  // 20000


