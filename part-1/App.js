const App = () => {
  return (
    <div>
      <FirstComponent />
      <NamedComponent name="ben" />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById("root"));
