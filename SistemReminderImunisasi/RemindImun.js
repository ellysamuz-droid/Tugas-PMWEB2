function lanjutkan(event) {
    event.preventDefault();
    var namaUser = document.forms["myForm"]["nama"].value;

    if(namaUser == ""){
        alert("Nama harap diisi dulu!");
        return;
    }

    document.getElementById("section").style.display = "none";
    document.getElementById("section2").style.display = "block";
}

function kirimData() {
    var namaUser = document.forms["myForm"]["nama"].value;
    alert("Registrasi Anda Berhasil, Selamat Datang" + namaUser)
}