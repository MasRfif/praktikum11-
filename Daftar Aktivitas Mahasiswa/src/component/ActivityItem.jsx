function ActivityItem({ activity, onDelete }) {
  return (
    <li style={{ marginBottom: "10px" }}>
      {activity}

      <button
        onClick={onDelete}
        style={{
          marginLeft: "10px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          padding: "5px 10px",
          cursor: "pointer",
        }}
      >
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;
