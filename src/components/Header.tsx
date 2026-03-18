import {useContext} from "react";
import {SWContext} from "../utils/context.ts";
import {characters} from "../utils/constants.ts";
import Navigation from "./Navigation.tsx";

const Header = () => {
    const {hero, isError} = useContext(SWContext);

    return (
        <header className="rounded-t-3xl bg-gray">
            <Navigation/>
            <h1 className="text-center text-4xl py-6">
                {isError ? "Error" : characters[hero].name}
            </h1>
        </header>
    );
};

export default Header;