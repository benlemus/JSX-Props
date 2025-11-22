const Person = (props) => {
  return (
    <div>
      <p>Learn some information about this person</p>
      <h2>{props.name.length > 8 ? props.name.slice(0, 7) : props.name}</h2>
      <h3>{props.age >= 18 ? "please go vote" : "you must be 18"}</h3>

      <h2>Hobbies:</h2>
      <ul>
        {props.hobbies.map((h) => (
          <li>{h}</li>
        ))}
      </ul>
    </div>
  );
};
