import {useContext, useEffect} from "react";
import {SWContext} from "../utils/context.ts";
import Text from "./ui/Text.tsx";

const ErrorPage = () => {
    const {setIsError} = useContext(SWContext);

    useEffect(() => {
        setIsError(true);

        return () => setIsError(false); // сбрасываем при уходе со страницы
    }, []);

    return (
        <Text>
            O-o-ops! Something went wrong
        </Text>
    );
};

export default ErrorPage;