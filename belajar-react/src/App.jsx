import Header from "./Header";
import Footer from "./Footer";
import Profile from "./Profile";
import { useState } from "react";
import ActivityItem from "./ActivityItem";

function App() {
  // const nama = "Naufal";
  const [nama, setNama] = useState("");
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);
  // const mahasiswa = ["Naufal", "Budi", "Andi"];
  const mahasiswa = [];

  const [activities, setActivities] = useState([
    "Belajar React",
    "Mengerjakan Tugas",
    "Praktikum Web",
  ]);
  const [newActivity, setNewActivity] = useState("");

  const addActivity = () => {
    if (newActivity === "") {
      alert("Input tidak boleh kosong");
      return;
    }

    setActivities([...activities, newActivity]);

    setNewActivity("");
  };

  // hapus aktivitas
  const deleteActivity = (index) => {
    const updatedActivities = activities.filter((item, i) => i !== index);

    setActivities(updatedActivities);
  };
  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <Header />

      {/* <Profile name="Naufal" role="Frontend Developer" /> */}
      <Profile
        name="Naufal"
        role="Frontend Developer"
        age={20}
        email="naufal@example.com"
      />

      {/* <Profile
        name="Naufal2"
        role="Frontend Developerq"
        age={20}
        email="naufal@example.com"
      /> */}

      <input
        type="text"
        placeholder="Masukkan nama"
        onChange={(e) => setNama(e.target.value)}
      />

      <h1>Belajar React</h1>
      <p>Halo, nama saya {nama}</p>

      <h1>Counter : {count}</h1>

      <button onClick={() => setCount(count + 1)}>Tambah</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <button onClick={() => setShow(!show)}>Show / Hide</button>

      {show && <h1>React Sedang Ditampilkan</h1>}

      <h1>Daftar Mahasiswa</h1>

      {mahasiswa.map((item, index) => (
        <li key={index}>{item}</li>
      ))}

      {mahasiswa.length > 0 ? (
        mahasiswa.map((item, index) => <li key={index}>{item}</li>)
      ) : (
        <h2>Data Kosong</h2>
      )}

      <h1>Daftar Aktivitas Mahasiswa</h1>

      <input
        type="text"
        placeholder="Masukkan aktivitas"
        value={newActivity}
        onChange={(e) => setNewActivity(e.target.value)}
      />

      <button onClick={addActivity}>Tambah</button>

      <br />
      <br />

      <button onClick={() => setShow(!show)}>Show / Hide List</button>

      <hr />

      {show ? (
        activities.length > 0 ? (
          activities.map((activity, index) => (
            <ActivityItem
              key={index}
              activity={activity}
              onDelete={() => deleteActivity(index)}
            />
          ))
        ) : (
          <h2>Belum ada aktivitas</h2>
        )
      ) : (
        <h2>List disembunyikan</h2>
      )}

      <Footer />
    </div>
  );
}

export default App;
