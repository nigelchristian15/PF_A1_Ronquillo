import "./cover.css";

function Caleb() {
  return (
    <div className="d-flex h-100 text-center text-bg-dark">

      {/* SVG Icons */}
      <svg xmlns="http://www.w3.org/2000/svg" className="d-none">
        <symbol id="check2" viewBox="0 0 16 16">
          <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
        </symbol>
      </svg>

      {/* Theme Toggle */}
      <div className="dropdown position-fixed bottom-0 end-0 mb-3 me-3">
        <button
          className="btn btn-primary dropdown-toggle"
          data-bs-toggle="dropdown"
        >
          Toggle Theme
        </button>
        <ul className="dropdown-menu dropdown-menu-end shadow">
          <li><button className="dropdown-item">Light</button></li>
          <li><button className="dropdown-item">Dark</button></li>
        </ul>
      </div>

      {/* Main Container */}
      <div className="cover-container d-flex w-100 h-100 p-3 mx-auto flex-column">

        <header className="mb-auto">
          <div>
            <h3 className="float-md-start mb-0">Cover</h3>
            <nav className="nav nav-masthead justify-content-center float-md-end">
              <a className="nav-link fw-bold py-1 px-0 active" href="#">Home</a>
              <a className="nav-link fw-bold py-1 px-0" href="#">Features</a>
              <a className="nav-link fw-bold py-1 px-0" href="#">Contact</a>
            </nav>
          </div>
        </header>

        <main className="px-3">
          <h1>Cover your page.</h1>
          <p className="lead">
            Cover is a one-page template for building simple and beautiful home
            pages. Download, edit the text, and add your own fullscreen background
            photo to make it your own.
          </p>
          <p className="lead">
            <a href="#" className="btn btn-lg btn-light fw-bold border-white bg-white">
              Learn more
            </a>
          </p>
        </main>

        <footer className="mt-auto text-white-50">
          <p>
            Cover template for{" "}
            <a href="https://getbootstrap.com/" className="text-white">
              Bootstrap
            </a>
            , by{" "}
            <a href="https://x.com/mdo" className="text-white">
              @mdo
            </a>.
          </p>
        </footer>

      </div>
    </div>
  );
}

export default Caleb;
