const Button = ({ text, className, onclick }) => (
  <button onClick={onclick} className={className}>
    {text}
  </button>
);

export default Button;
