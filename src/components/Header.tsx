import Navigation from "./Navigation.tsx";

type HeaderProps = {
    heroName: string;
};

const Header = ({ heroName }: HeaderProps) => {
    return (
        <header className="rounded-t-3xl bg-gray">
            <Navigation/>
            <h1 className="text-center text-4xl py-6">{heroName ? heroName : "Luke Skywalker"}</h1>
        </header>
    )
}

export default Header;