const Alert = ({ message, style = "success" }) => {
  const colors = {
    success: "rgba(28, 213, 52, 0.741)",
    danger: "rgb(242, 83, 83)",
    warning: "rgb(242, 205, 83)",
  };

  const borderColors = {
    success: "rgba(21, 171, 4, 1)",
    danger: "rgb(242, 12, 12)",
    warning: "rgba(241, 173, 27, 1)",
  };

  return (
    <div
      className="alert-container"
      style={{
        backgroundColor: colors[style],
        borderColor: borderColors[style],
      }}
    >
      <div className="alert">
        <h2>{message}</h2>
      </div>
    </div>
  );
};
