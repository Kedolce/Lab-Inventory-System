import "./style.css";

const inventoryForm = document.getElementById("inventoryForm");
const namaBarang = document.getElementById("inputNamaBarang");
const jumlahBarang = document.getElementById("inputJumlahBarang");
const kategoriBarang = document.getElementById("inputKategori");

const totalBarang = document.getElementById("totalBarang");
let totalBarangValue = 0;

const inventoryContainer = document.getElementById("inventoryContainer");

inventoryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  //-----------------------------
  const namaBarangValue = namaBarang.value.trim().replace(/\s+/g, " ");
  const jumlahBarangValue = jumlahBarang.value;

  if (Number(jumlahBarangValue) <= 0) {
    alert("Jumlah barang harus lebih dari 0");
    return;
  }
  const kategoriBarangValue = kategoriBarang.value;
  //-----------------------------
  if (
    namaBarangValue === "" ||
    jumlahBarangValue === "" ||
    kategoriBarangValue === ""
  ) {
    alert("Semua field harus diisi!");
    return;
  }
  //----------------------------- styling card
  const card = document.createElement("div");
  card.classList.add(
    "bg-[#f0ede4]",
    "text-[#004741]",
    "p-4",
    "rounded-lg",
    "font-bold",
  );
  //----------------------------- create HTML card
  card.innerHTML = `
  <h3>Nama Barang : ${namaBarangValue}</h3>
  <h3>Kategori : ${kategoriBarangValue}</h3>
  <h3 class="jumlahBarang">
  Jumlah : ${jumlahBarangValue}
  </h3>

  <div class="btnContainer">
    <div class="btnContainer2">
    <button class="btnTambah">+</button>
    <button class="btnKurang">-</button>
    </div>
    <button class="btnHapus">Hapus</button>
  </div>
`;
  //----------------------------- input card ke browser dan reset value
  inventoryContainer.appendChild(card);
  namaBarang.value = "";
  jumlahBarang.value = "";
  kategoriBarang.value = "";
  //-----------------------------styling container utama btn card
  const btnContainer = card.querySelector(".btnContainer");
  btnContainer.classList.add(
    "flex",
    "gap-4",
    "mt-4",
    "justify-between",
    "text-[#f0ede4]",
  );
  //----------------------------- styling container btn + -
  const btnContainer2 = card.querySelector(".btnContainer2");
  btnContainer2.classList.add("flex", "gap-4");
  //----------------------------- styling btn +
  const btnTambah = card.querySelector(".btnTambah");
  btnTambah.classList.add(
    "size-10",
    "bg-green-400",
    "rounded-lg",
    "hover:bg-green-600",
    "transition-all",
    "font-bold",
  );
  //----------------------------- styling btn -
  const btnKurang = card.querySelector(".btnKurang");
  btnKurang.classList.add(
    "size-10",
    "bg-red-600",
    "rounded-lg",
    "hover:bg-red-800",
    "transition-all",
    "font-bold",
  );
  //----------------------------- styling btn hapus
  const btnHapus = card.querySelector(".btnHapus");
  btnHapus.classList.add(
    "px-4",
    "py-2",
    "bg-red-600",
    "rounded-lg",
    "hover:bg-red-800",
    "transition-all",
    "font-bold",
  );
  //----------------------------- logika btn + -
  const jumlahBarangText = card.querySelector(".jumlahBarang");
  let stok = Number(jumlahBarangValue);

  btnTambah.addEventListener("click", () => {
    stok++;
    jumlahBarangText.textContent = `Jumlah : ${stok}`;
  });

  btnKurang.addEventListener("click", () => {
    if (stok > 0) {
      stok--;
      jumlahBarangText.textContent = `Jumlah : ${stok}`;
    } else {
      alert("Stok habis");
    }
  });
  //----------------------------- logika btn hapus
  btnHapus.addEventListener("click", () => {
    const konfirmasi = confirm(`Yakin ingin menghapus ${namaBarangValue}?`);

    if (konfirmasi) {
      card.remove();

      totalBarangValue--;
      totalBarang.textContent = `Total Barang : ${totalBarangValue}`;
    }
  });

  //----------------------------- logika total barang
  totalBarangValue++;
  totalBarang.textContent = `Total Barang : ${totalBarangValue}`;
});
