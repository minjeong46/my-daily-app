import type { BtnProps } from "./Button.types";
const Button = ({ text, variant, type }: BtnProps) => {
    const base = "py-1 px-3 rounded-md whitespace-nowrap cursor-pointer";
    const styled = {
        blue: "bg-blue-400 hover:bg-blue-500/90 text-white",
        gray: "bg-gray-200 hover:bg-gray-300/70 text-black",
    };

    return <button type={type} className={`${base} ${styled[variant]}`}>{text}</button>;
};

export default Button;
