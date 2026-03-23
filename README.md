# SistemReminderImunisasi
berisi tampilan sederhana yang disusun dengan html dan css.
terdiri dari 1 halaman utama dan 1 halaman login lanjutan, juga ada lanjutan link jurnal

# Praktkum2
berisi 4 halaman yang disusun dengan desain bootstrap
karena menggunakan desain bootstrap, pengaturan yang biasanya ada didalam css diatur dalam <style></style>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"> bagian ini berfungsi untuk mengambil/menyambungkan dengan bootstrap

# pengaturan Bagian
-nav bar
<div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="registrasi">
                        <a class="nav-link" href="profil.html">PROFIL</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" href="timetable.html">TIMETABLE</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#"></a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link disabled" aria-disabled="true">Disabled</a>
                    </li>
                </ul>
            </div>
ada bagian nav-link active dan hanya nav-link saja, kegunaan active untuk memperbesar dan mempertebal bagian tersebut.sebagai tanda sedang berada pada halaman tersebut

-kegunaan code pada  style
background-image: url("bgimunisasi.jpg");      --> jika kita menginginkan background denan foto maka harus menggunakan code ini untuk mengarahkan ke file foto 
background-size:                               --> mengatur panjang lebar backgound. bisa menggunakan px, atau 'cover' agar otomatis menyesuaikan ukuran backgroundnya
background-position:                           --> posisi background diatur disini, jika ingin ditengah menggunakan center, bisa juga menggunakan pengaturan px atau %
background-repeat:                             --> menatur pengulangan background. repeat ini biasanya digunakan saat backgrund kita berupa img. repeat=pengulangan kesamping dan kebawah, no-repeat=tanpa  pengulangan, repeat-x=pengulangan kesampingsja, repeat-y=pengulangan kebawah saja 
padding:                                       --> mengatur jarak antara elemen didalam(teks, ikon, button) dengan garis tepi 
margin:                                        --> mengatur jarak diluar elemen. bisa untuk antar container
border-radius:                                 --> emngatur ketebalan garis tepi
