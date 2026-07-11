
const NavBar = () => {
  return (
    <div class="container">
        <nav className="navbar navbar-expand-lg bg-body-tertiary" >
            <div className="container-fluid" >
                <a className="navbar-brand" href="#">Pet Adoption App</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
                    <div className="navbar-nav gap-5">
                        <a className="nav-link" href="/">Add Pet</a>
                        <a className="nav-link" href="/search">Search Pet</a>
                        <a className="nav-link" href="/delete">Delete Pet</a>
                        <a className="nav-link" href="/view">View Pet</a>
                    </div>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default NavBar
