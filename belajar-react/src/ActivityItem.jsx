function ActivityItem({ activity, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "10px",
      }}
    >
      <h3>{activity}</h3>

      <button onClick={onDelete}>Hapus</button>
    </div>
  );
}

export default ActivityItem;
