const Button = ({ text, className, onclick, style }) => (
  <button onClick={onclick} className={className} style={style}>
    {text}
  </button>
);

export default Button;
