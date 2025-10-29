import Button from "./ui/Button";

const Header = () => {
    return (
        <header className="py-6 px-2 flex justify-between border-b border-b-gray-200">
            <h2 className="font-bold text-2xl">🗓️ MY LOG</h2>
            <Button text="로그인" variant="gray" />
        </header>
    );
};

export default Header;
