import "./style.css";

const inventoryForm = document.getElementById("inventoryForm");
const namaBarang = document.getElementById("inputNamaBarang");
const jumlahBarang = document.getElementById("inputJumlahBarang");
const kategoriBarang = document.getElementById("inputKategori");

const inventoryContainer = document.getElementById("inventoryContainer");

inventoryForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const namaBarangValue = namaBarang.value.trim().replace(/\s+/g, " ");
  const jumlahBarangValue = jumlahBarang.value;
  const kategoriBarangValue = kategoriBarang.value;

  if (
    namaBarangValue === "" ||
    jumlahBarangValue === "" ||
    kategoriBarangValue === ""
  ) {
    alert("Semua field harus diisi!");
    return;
  }

  console.log(namaBarangValue);
  console.log(jumlahBarangValue);
  console.log(kategoriBarangValue);

  const card = document.createElement("div");
  card.classList.add("bg-[#004741]");
  card.classList.add("text-white");
  card.classList.add("p-4");
  card.classList.add("rounded-lg");

  card.innerHTML = `
  <h3>Nama Barang : ${namaBarangValue}</h3>
  <h3>Kategori : ${kategoriBarangValue}</h3>
  <h3>Jumlah : ${jumlahBarangValue}</h3>

  <div>
    <button>+</button>
    <button>-</button>
    <button class="btnHapus">Hapus</button>
  </div>
`;

inventoryContainer.appendChild(card);
namaBarang.value = "";
jumlahBarang.value = "";
kategoriBarang.value = "";

const btnHapus = card.querySelector(".btnHapus");

btnHapus.addEventListener("click", () => {
  card.remove();
});
});