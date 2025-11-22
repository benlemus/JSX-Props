const App = () => {
  return (
    <div className="tweet-container">
      <div className="tweet-content">
        <Tweet
          username="blem"
          name="ben"
          date="Nov 21, 2025"
          message="this is the first tweet."
        />

        <Tweet
          username="mailManWatcher"
          name="milo"
          date="Nov 21, 2025"
          message="this is the second tweet."
        />

        <Tweet
          username="meowmeow5"
          name="marvin"
          date="Nov 21, 2025"
          message="this is the third tweet."
        />
      </div>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById("root"));
