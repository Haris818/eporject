function Header() {
  return (
    <header>
      <div className="header-area header-transparent">
        <div className="main-header header-sticky">
          <div className="container-fluid">
            <div className="menu-wrapper d-flex align-items-center justify-content-between">

              {/* Logo */}
              <div className="logo">
                <a href="/">
                  <img src="/assets/img/logo/logo.png" alt="logo" />
                </a>
              </div>

              {/* Main Menu */}
              <div className="main-menu f-right d-none d-lg-block">
                <nav>
                  <ul id="navigation">
                    <li><a href="/home">Home</a></li>
                    <li><a href="/about">About</a></li>
                   
                    
                   
                    
                    <li><a href="/contact">Contact</a></li>
                  </ul>
                </nav>
              </div>

              {/* Button */}
              <div className="header-btns d-none d-lg-block f-right">
                <a href="/register" className="btn">Register</a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
