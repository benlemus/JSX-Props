const App = () => {
  return (
    <div>
      <Person name="marvin" age="10" hobbies={["biking", "hiking"]} />
      <Person name="milo" age="2" hobbies={["barking", "chewing", "running"]} />
      <Person
        name="ben"
        age="50"
        hobbies={["biking", "coding", "hanging out with friends", "eating"]}
      />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById("root"));
