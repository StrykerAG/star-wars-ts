import Header from "./components/Header.tsx";
import Main from "./components/Main.tsx";
import Footer from "./components/Footer.tsx";
import {useState} from "react";
import {navItems, characters, defaultHero} from "./utils/constants";
import {SWContext} from "./utils/context.ts";


function App() {
    const [page, setPage] = useState(navItems[0]);
    const [heroName, setHeroName] = useState(characters[defaultHero].name);

    return (
        <div className={'mx-2'}>
            <SWContext value={{page, changePage: setPage}}>
                <Header heroName={heroName}/>
                <Main setHeroName={setHeroName}/>
                <Footer/>
            </SWContext>
        </div>
    )
}

export default App
