const Tweet = (props) => {
  return (
    <div className="tweet">
      <h5>
        {props.username}
        <span>({props.name})</span>
      </h5>
      <h6>{props.date}</h6>
      <h3>{props.message}</h3>
    </div>
  );
};
