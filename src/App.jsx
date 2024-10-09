import React from "react";
import { Provider } from "react-redux";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import { ThemeProvider } from "./context/theme/Provider";
import store from "./store";

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Header />
        <Main />
        <Footer />
      </ThemeProvider>
    </Provider>
  );
}

export default App;
