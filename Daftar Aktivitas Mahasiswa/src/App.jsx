import { useState } from "react";
import ActivityItem from "./component/ActivityItem";

function App() {
  const [activities, setActivities] = useState([
    "Belajar React",
    "Mengerjakan Tugas",
  ]);

  const [input, setInput] = useState("");

  const addActivity = () => {
    if (input.trim() === "") return;

    setActivities([...activities, input]);
    setInput("");
  };

  const deleteActivity = (index) => {
    const newActivities = activities.filter((_, i) => i !== index);
    setActivities(newActivities);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Daftar Aktivitas</h1>

      <input
        type="text"
        placeholder="Masukkan aktivitas"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addActivity}>Tambah</button>

      <hr />

      {activities.length === 0 ? (
        <p>Belum ada aktivitas</p>
      ) : (
        <ul>
          {activities.map((activity, index) => (
            <ActivityItem
              key={index}
              activity={activity}
              onDelete={() => deleteActivity(index)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
