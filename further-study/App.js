const App = () => {
  return (
    <div>
      <div className="alert-section">
        <div>
          <Alert message="nice one!" style="success" />
          <Alert message="ahhhhhh" style="danger" />
          <Alert message="be careful!" style="warning" />
        </div>
      </div>

      <div className="button-section">
        <Button text="add" style="success" />
        <Button text="delete" style="danger" />
        <Button text="confirm" style="warning" />
      </div>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById("root"));
