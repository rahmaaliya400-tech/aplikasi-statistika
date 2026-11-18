
import { useEffect, useState } from "react"
import { db } from "./firebase";
import {
  collection,
  getDocs,
  query,
  orderBy
} from "firebase/firestore";

function RiwayatNilai() {
  const [dataNilai, setDataNilai] = useState([]);
  const [memuat, setMemuat] = useState(true);

  useEffect(() => {
    async function ambilDataNilai() {
      try {
        const q = query(
          collection(db, "nilai_siswa"),
          orderBy("createdAt", "desc")
        );

        const hasil = await getDocs(q);

        const daftarNilai = hasil.docs
          .map((dokumen) => ({
            id: dokumen.id,
            ...dokumen.data()
          }))
          .filter((item) => item.nilai !== undefined);

        setDataNilai(daftarNilai);
      } catch (error) {
        console.error("Gagal mengambil riwayat nilai:", error);
      } finally {
        setMemuat(false);
      }
    }

    ambilDataNilai();
  }, []);

  return (
    <section className="container">
      <div className="hero-card">
        <div>
          <h2>📚 Riwayat Hasil Latihan</h2>
          <p>Daftar hasil latihan siswa yang tersimpan.</p>
        </div>
      </div>

      {memuat ? (
        <p>Memuat data nilai...</p>
      ) : dataNilai.length === 0 ? (
        <p>Belum ada hasil latihan yang tersimpan.</p>
      ) : (
        <div className="materi-list">
          {dataNilai.map((item) => (
            <div className="materi-card card-latihan" key={item.id}>
              <h3>{item.nama}</h3>
              <p>Kelas: {item.kelas}</p>
              <h2>Nilai: {item.nilai}</h2>
              <p>Jawaban benar: {item.jumlahBenar}</p>
              <p>Jawaban salah: {item.jumlahSalah}</p>
              <p>Total soal: {item.totalSoal}</p>
              <p>
                Waktu pengerjaan:{" "}
                {item.createdAt?.toDate
                  ? item.createdAt.toDate().toLocaleString("id-ID")
                  : "Belum tersedia"}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default RiwayatNilai;
