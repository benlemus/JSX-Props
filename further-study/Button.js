const Button = ({ text, style = "success" }) => {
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
    <div className="button-container">
      <button
        style={{
          backgroundColor: colors[style],
          borderColor: borderColors[style],
        }}
      >
        {text}
      </button>
    </div>
  );
};
