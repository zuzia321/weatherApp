interface IButtonProps {
  label: string;
  onClick: () => void;
  type: "find" | "det";
}
const ClassNameMap = {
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
