const Button = ({ text, className, onclick, style, type }) => (
  <button type={type} onClick={onclick} className={className} style={style}>
    {text}
  </button>
);

export default Button;
