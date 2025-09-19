import { Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";

const Header = () => {
  const [isDark, setIsDark] = useTheme();

  // if(isDark){
  //   document.body.classList.add("dark")
  // }else document.body.classList.remove("dark");

  return (
    <div>
      <header className={`header-container ${isDark ? "dark" : ""}`}>
        <div className="header-content">
          <h2 className="title">
            <Link to="/">Where in the world?</Link>
          </h2>

        {/* for testing */}
        <Link to={"/contact"}>Contact</Link>

          <p className="theme-changer" onClick={()=> {
            // document.body.classList.toggle("dark");
            setIsDark(!isDark);
            localStorage.setItem("isDarkMode", !isDark);

            } }>
            <i className={`fa-regular fa-${isDark ? "sun" : "moon"}`} />
            &nbsp;&nbsp; {isDark ? "Light" : "Dark"} Mode
          </p>
        </div>
      </header>
    </div>
  );
};

export default Header;
