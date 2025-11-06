import MainLayout from "./ui/main-layout/MainLayout.tsx";
import FakeMultiThemeProvider from "./providers/fake-multi-theme-provider/FakeMultiThemeProvider.tsx";
import Header from "./components/header/Header.tsx";
import Timer from "./timer/Timer.tsx";

function App() {

    return (
        <FakeMultiThemeProvider>
            <MainLayout>
                <Header/>
                <Timer/>
            </MainLayout>
        </FakeMultiThemeProvider>
    )
}
export default App
