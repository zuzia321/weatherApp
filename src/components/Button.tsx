interface IButtonProps {
  label: string;
  onClick: () => void;
  type: "add" | "del" | "icon" | "find" | "det";
}
const ClassNameMap = {
  add: "buttonAdd",
  del: "buttonClean",
  icon: "icon",
  find: "buttonWeather",
  det: "buttonDetails",
};
const Button = (props: IButtonProps) => {
  const { label, onClick, type } = props;
  return (
    <button className={ClassNameMap[type]} onClick={onClick}>
      {label}
    </button>
  );
};
export default Button;
