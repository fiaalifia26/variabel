function hitung() {
    let nama = document.getElementById("nama").value;
    let kelas = document.getElementById("kelas").value;
    let harga = Number(document.getElementById("voucher").value);
    let jumlah = Number(document.getElementById("jumlah").value);
    let bayar = Number(document.getElementById("bayar").value);

    if (nama === "" || kelas === "" || jumlah < 1 || bayar <= 0) {
        alert("Mohon isi semua data dengan benar!");
        return;
    }

    let subtotal = harga * jumlah;
    let diskon = subtotal * 0.05;
    let admin = 1000;
    let total = subtotal - diskon + admin;
    let kembalian = bayar - total;

    if (bayar < total) {
        alert("Uang pembayaran kurang!");
        return;
    }

    document.getElementById("subtotal").innerHTML =
        "Rp" + subtotal.toLocaleString("id-ID");

    document.getElementById("diskon").innerHTML =
        "Rp" + diskon.toLocaleString("id-ID");

    document.getElementById("admin").innerHTML =
        "Rp" + admin.toLocaleString("id-ID");

    document.getElementById("total").innerHTML =
        "Rp" + total.toLocaleString("id-ID");

    document.getElementById("kembalian").innerHTML =
        "Rp" + kembalian.toLocaleString("id-ID");

    document.getElementById("pesan").innerHTML =
        "Pembayaran berhasil! Terima kasih, " + nama + ".";
}