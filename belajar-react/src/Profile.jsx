// function Profile(props) {
//   return (
//     <div>
//       <h2>Nama : {props.name}</h2>
//       <p>Role : {props.role}</p>
//     </div>
//   );
// }

// export default Profile;

function Profile({ name, role, age, email }) {
  return (
    <div>
      <h2>Nama : {name}</h2>
      <p>Role : {role}</p>
      <p>Umur : {age}</p>
      <p>Email : {email}</p>
    </div>
  );
}

export default Profile;
